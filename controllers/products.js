const getAllProducts=async(req,res)=>{
    res.status(200).json({msg:"i am fine"})
}

const getAllProductsTesting=async(req,res)=>{
    res.status((200).json({msg:"i am i am doing good"}))

}

module.exports={getAllProducts,getAllProductsTesting};