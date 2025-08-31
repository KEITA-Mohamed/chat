import {SidebarDemo} from "./components/demo.tsx";
import AuthProvider from "./components/AuthProvider/AuthProvider.tsx";
import ChatProvider from "./components/ChatProvider/ChatProvider.tsx";
import FloatingChats from "./components/floatingChats.tsx";

function App() {
    return (
        <AuthProvider>
            <ChatProvider>
                <SidebarDemo/>
                <FloatingChats/>
            </ChatProvider>
        </AuthProvider>
    )
}

export default App
