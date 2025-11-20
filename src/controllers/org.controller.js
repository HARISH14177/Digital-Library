import prisma from '../config/prisma.js';

export const getSubscription = async(req,res)=>{
    const orgId = req.user.organizationId;
    const org = await prisma.organization.findUnique({ where: { id: orgId }, select: { id: true, name: true, subscriptionPlan: true, status: true, createdAt: true } });
    res.json(org);
};

export const updateSubscription = async(req,res)=>{
    try {
        const orgId = req.user.organizationId;
        const {subscriptionPlan} = req.body;
        const updated = await prisma.organization.update({ where: { id: orgId }, data: { subscriptionPlan, status } });
        res.json(updated);
        
    } catch (error) {
        res.status(500).json({message:error.message});
    }
}