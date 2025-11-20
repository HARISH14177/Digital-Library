import prisma from "../config/prisma.js";

export const dashboardSummary = async (req, res) => {
  try {
    const orgId = req.user.organizationId;

    const totalUsers = await prisma.user.count({
      where: { organizationId: orgId }
    });

    const totalBooks = await prisma.book.count({
      where: { organizationId: orgId }
    });

    const totalBorrowed = await prisma.borrowRecord.count({
      where: { organizationId: orgId, returnDate: null }
    });


    const totalReturned = await prisma.borrowRecord.count({
      where: { organizationId: orgId, returnDate: { not: null } }
    });

    return res.json({
      success: true,
      data: {
        totalUsers,
        totalBooks,
        totalBorrowed,
        totalReturned,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


export const topBorrowedBooks = async (req, res) => {
  try {
    const orgId = req.user.organizationId;

    const topBooks = await prisma.borrowRecord.groupBy({
      by: ["bookId"],
      where: { organizationId: orgId },
      _count: { bookId: true },
      orderBy: {
        _count: { bookId: "desc" },
      },
      take: 5,
    });

    const detailed = await Promise.all(
      topBooks.map(async (entry) => {
        const book = await prisma.book.findUnique({
          where: { id: entry.bookId },
        });

        return {
          bookId: entry.bookId,
          title: book?.title,
          author: book?.author,
          borrowCount: entry._count.bookId,
        };
      })
    );

    return res.json({ success: true, data: detailed });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


export const activeUsers = async (req, res) => {
  try {
    const orgId = req.user.organizationId;

    const users = await prisma.borrowRecord.groupBy({
      by: ["memberId"],
      where: { organizationId: orgId },
      _count: { memberId: true },
      orderBy: {
        _count: { memberId: "desc" },
      },
      take: 5,
    });

    const detailed = await Promise.all(
      users.map(async (entry) => {
        const member = await prisma.member.findUnique({
          where: { id: entry.memberId },
        });

        return {
          memberId: entry.memberId,
          name: member?.name,
          email: member?.email,
          borrowCount: entry._count.memberId,
        };
      })
    );

    return res.json({ success: true, data: detailed });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
