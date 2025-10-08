import express from 'express';
import axios from 'axios';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config()
console.log('API_KEY är:', process.env.API_KEY);


const app = express();
app.use(cors());

app.get('/api/quote', async (req, res) => {
    try {
        const response = await axios.get('https://api.api-ninjas.com/v1/quotes', {
            headers: {'X-Api-Key': process.env.API_KEY.trim()}
        })

        res.json(response.data);
    } catch(error) {
        console.error('Något gick fel med hämtningen', error)
        res.status(500).json({error: 'Fel vid hämtning av citat'})
    }
})

app.listen(3000, () => console.log('Servern körs på http://localhost:3000'))