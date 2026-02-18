import dotenv from "dotenv";
import { MongoClient, ServerApiVersion, ObjectId } from "mongodb"; // el teleono para hablar con la base de datos omnogot 
import express from "express";// fuente de communication 

dotenv.config();//para traducir el archivo .env a variables de entorno

const app = express(); // fuente de communication
const PORT = 3005;
const uri = process.env.MONGODB_URI;

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true
    }
})
app.get('/hotels', async (req, res) => {
    try {
        await client.connect();
        const database = client.db("Hotels")
        const hotels = database.collection("Valence")
        const list = await hotels.find({}).toArray(); // find es para buscar y toArray para convertirlo en un array todos los documentos que encuentre los convierte en un array
        res.json({ sucess: true, data: list })
    } catch (error) {
        res.status(500).json({ sucess: false, message: error.message })// success es para indicar si la operación fue exitosa o no, y message es para enviar el mensaje de error al cliente

    }
    finally {
        await client.close();
    }
})
app.post('/hotels',  express.json(), async (req, res)=>{
    try{
        await client.connect();
        const database = client.db("Hotels")
        const hotels=database.collection("Valence")
        const result =await hotels.insertOne(req.body)
        res.json({sucess: false, error: error.message})
    }
     catch (error) {
        res.status(500).json({ sucess: false, message: error.message })// success es para indicar si la operación fue exitosa o no, y message es para enviar el mensaje de error al cliente

    }
    finally {
        await client.close();
    }
})
app.listen(PORT, () => {
    console.log(`your port is http://localhost:${PORT}`);
})