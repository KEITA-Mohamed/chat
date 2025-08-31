import { useContext } from "react";
import { ChatContext } from "../context/chatContext";
import FloatingChatWindow from "./floatingChatWindow";

const FloatingChats = () => {

    const { floatingChats, closeFloatingChat, toggleMinimizeChat } = useContext(ChatContext);


    return (
        <div className="fixed bottom-4 right-4 flex gap-2 items-end">
            {floatingChats.map((chat) => (
                <FloatingChatWindow
                    key={chat.conversation._id}
                    isMinimized={chat.isMinimized}
                    onMinimizeToggle={() => toggleMinimizeChat(chat.conversation._id)}
                    conversation={chat.conversation}
                    onClose={() => closeFloatingChat(chat.conversation._id)}
                />
            ))}
        </div>
    );
};

export default FloatingChats;
