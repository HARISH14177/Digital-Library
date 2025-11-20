import prisma from '../config/prisma.js';

export const getMembers = async (req, res) => {
  const orgId = req.user.organizationId;
  const members = await prisma.member.findMany({ where: { organizationId: orgId } });
  res.json(members);
};

export const createMember = async(req,res)=>{
    const orgId = req.user.organizationId;
    const{name,email}=req.body;
    const member = await prisma.member.create({data:{name,email,organizationId: orgId}});
    res.json(member);
}
export const getMemberById = async (req, res) => {
  const { id } = req.params;
  const orgId = req.user.organizationId;

  const member = await prisma.member.findUnique({
    where: { id: Number(id) }
  });

  if (!member || member.organizationId !== orgId) {
    return res.status(404).json({ message: "Member not found" });
  }

  res.json(member);
};
export const updateMember = async (req, res) => {
  const { id } = req.params;
  const { name, email } = req.body;
  const orgId = req.user.organizationId;

  const member = await prisma.member.findUnique({
    where: { id: Number(id) }
  });

  if (!member || member.organizationId !== orgId) {
    return res.status(404).json({ message: 'Member not found' });
  }

  const updated = await prisma.member.update({
    where: { id: Number(id) },
    data: { name, email }
  });

  res.json(updated);
};


export const deleteMember = async (req, res) => {
  const { id } = req.params;
  const orgId = req.user.organizationId;
  const member = await prisma.member.findUnique({ where: { id: Number(id) } });
  if (!member || member.organizationId !== orgId) return res.status(404).json({ message: 'Not found' });
  await prisma.member.delete({ where: { id: Number(id) } });
  res.json({ message: 'Deleted' });
};