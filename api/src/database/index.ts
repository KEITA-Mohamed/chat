import mongoose from 'mongoose';

mongoose.connect('mongodb+srv://mohamed:1234@cluster0.x08si.mongodb.net/chat?retryWrites=true&w=majority&appName=Cluster0')

    .then(() => {
        console.log('Connexion MongoDB reussie');
    })
    .catch(err => {
        console.error('Erreur de connexion MongoDB', err);
    });
