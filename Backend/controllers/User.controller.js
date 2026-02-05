import User from '../Schemas/User_Schema.js'
export const Message = async(req, res) => {
    try{
        let response =  req.body;
        console.log(response);
        const user = await User.create({
            name: response.name,
            age: response.age,
            address: response.address,
            gender: response.gender,
            description: response.description
        })
        res.status(201).json({
            success: true,
            message: "Data Saved",
            user
        })
    }
    catch(err){
        console.log("Error Occured ",err);
        res.status(500).json({
            success: false,
            message: "Error in saving data"
        });
    }
};
