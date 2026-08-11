const express=require("express")
const posts=require("../data/post.json")
const paginationRoute=express.Router()

paginationRoute.get("/offset",(req,res)=>{

    const page=parseInt(req.query.page) || 1;
    const limit=parseInt(req.query.limit) || 1;
    const offset=(page-1)*limit;

    data=posts.slice(offset,offset+limit)
    const total=posts.length;
    const totalPages=Math.ceil(total/limit);


    const pagination={
        totalPages,
        total,
        limit,
        currentPage:page,
        hasPrevPage:page >1,
        hasNextPage:page<totalPages,
    }
    return res.json({msg:"offset based pagination",data,pagination})
})

module.exports=paginationRoute;
