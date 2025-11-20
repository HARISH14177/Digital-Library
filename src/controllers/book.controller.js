import prisma from '../config/prisma.js';

export const listBooks = async(req,res)=>{
    const orgId = req.user.organizationId;
    const books = await prisma.book.findMany({
        where:{organizationId:orgId}

    })
    res.json(books);

};

export const createBook = async(req,res)=>{
    const orgId = req.user.organizationId;
    const {title,author,category}=req.body;
    const book = await prisma.book.create({ data: { title, author, category, organizationId: orgId } });
    res.json(book);
}

export const updateBook = async(req,res)=>{
    const{id}= req.params;
    const orgId = req.user.organizationId;
    const book = await prisma.book.findUnique({where:{id:Number(id)}});
    if(!book || book.organizationId !== orgId){
        return res.status(404).json({message:"Book not found"});

    }
};

export const deleteBook = async(req,res)=>{
    const{id}= req.params;
    const orgId = req.user.organizationId;
    const book = await prisma.book.findUnique({where:{id:Number(id)}});
    if (!book || book.organizationId !== orgId) return res.status(404).json({ message: 'Not found' });
    await prisma.book.delete({ where: { id: Number(id) } });
    res.json({ message: 'Deleted' })
}