import prisma from '../config/prisma.js';

export const borrowBook = async (req, res) => {
    try{
        const orgId = req.user.organizationId;
        const memberId = req.body.memberId || req.user.id;
        const {bookId} = req.body;
        if(!bookId){
            return res.status(400).json({message:"Book ID is required"});
        }
        const book = await prisma.book.findUnique({where:{id:Number(bookId)}});
        if(!book || book.organizationId !== orgId){
            return res.status(404).json({message:"Book not found"});
        }
        const member = await prisma.member.findUnique(
            {where:{id:Number(memberId)}}
        )
        if(!member || member.organizationId !== orgId){
            return res.status(404).json({message:"Member not found"});
        }
        const borrow = await prisma.borrowRecord.create(
            {data:{memberId:Number(memberId),bookId:Number(bookId),organizationId:orgId}}
            
        )
        await prisma.book.update({ where: { id: Number(bookId) }, data: { isAvailable: false } });
       res.json(borrow);

    }
    catch(error){
        res.status(500).json({message:error.message})

    }
}

export const returnBook = async (req, res) => {
  try {
    const orgId = req.user.organizationId;
    const { id } = req.params;
    const record = await prisma.borrowRecord.findUnique({ where: { id: Number(id) } });
    if (!record || record.organizationId !== orgId) return res.status(404).json({ message: 'Record not found' });
    const updated = await prisma.borrowRecord.update({ where: { id: Number(id) }, data: { returnDate: new Date() } });
    await prisma.book.update({ where: { id: updated.bookId }, data: { isAvailable: true } });
    res.json(updated);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

export const listBorrowRecords = async (req, res) => {
  const orgId = req.user.organizationId;
  const records = await prisma.borrowRecord.findMany({ where: { organizationId: orgId }, include: { book: true, member: true } });
  res.json(records);
};