import {useParams} from "react-router-dom";
import {useContext} from "react";
import {AuthContext} from "../../context";
import {ChatContext} from "../../context/chatContext.ts";
import {useFetchUser} from "../../hooks/useUsers.ts";
import {Card, CardHeader, CardContent} from "../../components/ui/card.tsx";
import {Button} from "../../components/ui/button.tsx";
import {fetchConversation} from "../../apis/conversations.ts";
//import {useConversation} from "../../hooks/useConversations.ts";
//import {fetchConversation} from "../../apis/conversations.ts";


function Profile() {
    const {id} = useParams();
    const {user: currentUser} = useContext(AuthContext);
    const {user: visitedUser} = useFetchUser(id);
    const {openFloatingChat} = useContext(ChatContext);

    const isOwnProfile = !id || currentUser?._id === id;
    const displayUser = isOwnProfile ? currentUser : visitedUser;




    const handleStartConversation = async () => {
        if (!currentUser || !visitedUser) return;

        try {
            const conversation = await fetchConversation(currentUser._id, visitedUser._id);

            if (!conversation?._id) {
                console.error("Conversation reçue sans ID :", conversation);
                return;
            }

            console.log("OUVERTURE CONVERSATION :", conversation._id, "avec", visitedUser._id);
            openFloatingChat(conversation);

        } catch (error) {
            console.error("Erreur lors de la récupération de la conversation :", error);
        }
    };


    return (
        <div className="flex justify-between container mx-auto p-4 gap-2 h-40">
            <Card className="basis-1/6 flex">
                <CardHeader className="flex justify-center">
                    <img className={"w-14 rounded-full"} alt={"Profile"}
                         src={"https://images.ctfassets.net/h6goo9gw1hh6/2sNZtFAWOdP1lmQ33VwRN3/24e953b920a9cd0ff2e1d587742a2472/1-intro-photo-final.jpg?w=1200&h=992&fl=progressive&q=70&fm=jpg"}/>
                    <p>{displayUser?.username}</p>
                </CardHeader>
                <CardContent className="flex justify-center">
                    <Button>suivre</Button>
                    <Button onClick={handleStartConversation}>Ecrire</Button>
                </CardContent>
            </Card>
        </div>


    )
}

export default Profile;