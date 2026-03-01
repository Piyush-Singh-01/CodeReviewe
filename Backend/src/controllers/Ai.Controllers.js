//Ai.Controllers.js
const generateContent = require('../service/Ai.Service');

const getResponse = async(req, res)=>{
    const code = req.body.code;

    if(!code){
        return res.status(400).send("Prompt is required");
    }

    const response = await generateContent(code);
    res.send(response);
}

module.exports = getResponse;




