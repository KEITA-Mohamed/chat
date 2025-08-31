// @ts-ignore
//const {User, Conversation} = require('./models');
/*import {User, Conversation} from './models'
//const mongoose = require('mongoose');
import mongoose from 'mongoose';

mongoose.connect('mongodb+srv://mohamed:1234@cluster0.x08si.mongodb.net/chat?retryWrites=true&w=majority&appName=Cluster0')
    .then(() => {
        console.log('Connexion MongoDB reussie');

        const newUser1 = new User({
            username: 'toto1',
            email : 'toto1@gmail.fr'
        });

        const newUser2 = new User({
            username: 'toto2',
            email : 'toto2@gmail.fr'
        });

        const newUser3 = new User({
            username: 'toto3',
            email : 'toto3@gmail.fr'
        });

        newUser1.save()
            .then((user)=>{
                console.log("user1 crée");
                const conversation1 = new Conversation({
                    type: 'private',
                    titile: "tache1",
                    participants: [newUser1._id],
                })
            });

        newUser2.save()
            .then((user)=>{
                console.log("user2 crée");
                const conversation2 = new Conversation({
                    type: 'private',
                    titile: "tache2",
                    participants: [newUser2._id],
                })
            });

        newUser3.save()
            .then((user)=>{
                console.log("user3 crée");
                const conversation3 = new Conversation({
                    type: 'private',
                    titile: "tache3",
                    participants: [newUser3._id],
                })
            });

    })
    .catch(err => {
        console.error('Erreur de connexion MongoDB', err);
    });*/