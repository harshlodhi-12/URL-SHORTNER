import express from "express";
import urlRoutes from "../routes/url.routes.js";
import urlModel from "../models/url.model.js";

const app = express();
app.use(express.json());
app.use("/api/urls", urlRoutes);

// *
// *http://localhost:3000/shortCode => redirects to the original url

app.get('/:code',async(req,res)=>{
    const {code}=req.params
    const url= await urlModel.findOne({
        shortCode:code
    })
    if(!url){
        return res.status(401).json({
            error:"url not foudnd"  
        })
    }
    res.redirect(302,url.originalUrl)

    //now to increase number of clicks
    await urlModel.findOneAndUpdate({
        shortCode:code
    },{
        $inc:{clicks:1}
    })
})
export default app;