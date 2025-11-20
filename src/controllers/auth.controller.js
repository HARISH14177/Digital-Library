import prisma from '../config/prisma.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const SALT_ROUNDS = 10;
export const signup = async (req, res) => {
    try {
        const { orgName, orgEmail, adminName, adminEmail, password, address } = req.body;

        if (!orgName || !orgEmail || !adminName || !adminEmail || !password || !address) {
            return res.status(400).json({ message: "Missing Fields" });
        }

        const existingOrg = await prisma.organization.findUnique({
            where: { email: orgEmail }
        });

        if (existingOrg) {
            return res.status(400).json({ message: "Organization already exists" });
        }

        const existingAdmin = await prisma.user.findUnique({
            where: { email: adminEmail }
        });

        if (existingAdmin) {
            return res.status(400).json({ message: "Admin email already exists" });
        }

        const org = await prisma.organization.create({
            data: {
                name: orgName,
                email: orgEmail,
                address
            }
        });

        const hashed = await bcrypt.hash(password, 10);

        const admin = await prisma.user.create({
            data: {
                name: adminName,
                email: adminEmail,
                password: hashed,
                role: 'ADMIN',
                organizationId: org.id
            }
        });

        const token = jwt.sign(
            {
                id: admin.id,
                email: admin.email,
                role: admin.role,
                organizationId: org.id
            },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN }
        );

        res.json({
            token,
            org: { id: org.id, name: org.name, email: org.email },
            admin: { id: admin.id, name: admin.name, email: admin.email }
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const login = async(req,res)=>{
    try {
        const {email,password} = req.body;
        if(!email || !password){
            return res.status(400).json({message:"Missing Fields"});
        }
        const user = await prisma.user.findUnique({where:{email}});
        if(!user){
            return res.status(404).json({message:"User not found"});
        }const ok = await bcrypt.compare(password,user.password);
        if(!ok){
            return res.status(401).json({message:"Invalid credentials"});
        }
        const token = jwt.sign({ id: user.id, email: user.email, role: user.role, organizationId: user.organizationId }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });
        res.json({ token, user: { id: user.id, email: user.email, role: user.role, organizationId: user.organizationId } });


    } catch (error) {
        res.status(500).json({message:error.message})
    }
}