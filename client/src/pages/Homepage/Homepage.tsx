import {useState} from "react";
import {useFetchUsers} from "../../hooks/useUsers.ts";
import {FileTextIcon} from "@radix-ui/react-icons"
import {BellIcon} from "lucide-react"
import {cn} from "../../lib/utils"
import AnimatedList from "../../components/animated-list-demon"
import {BentoCard, BentoGrid} from "../../components/magicui/bento-grid"
import {Marquee} from "../../components/magicui/marquee"

import {Command, CommandEmpty, CommandInput, CommandItem, CommandList} from "../../components/ui/command"
import {useNavigate} from "react-router-dom";


const files = [
    {
        name: "bitcoin.pdf",
        body: "Bitcoin is a cryptocurrency invented in 2008 by an unknown person or group of people using the name Satoshi Nakamoto.",
    },
    {
        name: "finances.xlsx",
        body: "A spreadsheet or worksheet is a file made of rows and columns that help sort data, arrange data easily, and calculate numerical data.",
    },
    {
        name: "logo.svg",
        body: "Scalable Vector Graphics is an Extensible Markup Language-based vector image format for two-dimensional graphics with support for interactivity and animation.",
    },
    {
        name: "keys.gpg",
        body: "GPG keys are used to encrypt and decrypt email, files, directories, and whole disk partitions and to authenticate messages.",
    },
    {
        name: "seed.txt",
        body: "A seed phrase, seed recovery phrase or backup seed phrase is a list of words which store all the information needed to recover Bitcoin funds on-chain.",
    },
]

const reviews = [
    {
        name: "John",
        username: "@john",
        body: "I'm at a loss for words. This is amazing. I love it.",
        img: "https://avatar.vercel.sh/john",
    },
    {
        name: "Jane",
        username: "@jane",
        body: "I'm at a loss for words. This is amazing. I love it.",
        img: "https://avatar.vercel.sh/jane",
    },
];

const firstRow = reviews.slice(0, reviews.length / 2);
const secondRow = reviews.slice(reviews.length / 2);

const ReviewCard = ({img, name, username, body,}: {
    img: string;
    name: string;
    username: string;
    body: string;
}) => {
    return (
        <figure
            className={cn(
                "relative h-full w-64 cursor-pointer overflow-hidden rounded-xl border p-4",
                // light styles
                "border-gray-950/[.1] bg-gray-950/[.01] hover:bg-gray-950/[.05]",
                // dark styles
                "dark:border-gray-50/[.1] dark:bg-gray-50/[.10] dark:hover:bg-gray-50/[.15]",
            )}
        >
            <div className="flex flex-row items-center gap-2">
                <img className="rounded-full" width="32" height="32" alt="" src={img}/>
                <div className="flex flex-col">
                    <figcaption className="text-sm font-medium dark:text-white">
                        {name}
                    </figcaption>
                    <p className="text-xs font-medium dark:text-white/40">{username}</p>
                </div>
            </div>
            <blockquote className="mt-2 text-sm">{body}</blockquote>
        </figure>
    );
};

const features = [
    {
        Icon: FileTextIcon,
        name: "Actualité",
        description: "We automatically save your files as you type.",
        href: "#",
        cta: "Learn more",
        className: "",
        background: (
            <Marquee
                pauseOnHover
                className="absolute top-10 [--duration:20s] [mask-image:linear-gradient(to_top,transparent_40%,#000_100%)] "
            >
                {files.map((f, idx) => (
                    <figure
                        key={idx}
                        className={cn(
                            "relative w-32 cursor-pointer overflow-hidden rounded-xl border p-4",
                            "border-gray-950/[.1] bg-gray-950/[.01] hover:bg-gray-950/[.05]",
                            "dark:border-gray-50/[.1] dark:bg-gray-50/[.10] dark:hover:bg-gray-50/[.15]",
                            "transform-gpu blur-[1px] transition-all duration-300 ease-out hover:blur-none",
                        )}
                    >
                        <div className="flex flex-row items-center gap-2">
                            <div className="flex flex-col">
                                <figcaption className="text-sm font-medium dark:text-white ">{f.name}</figcaption>
                            </div>
                        </div>
                        <blockquote className="mt-2 text-xs">{f.body}</blockquote>
                    </figure>
                ))}
            </Marquee>
        ),
    },
    {
        Icon: BellIcon,
        name: "Notifications",
        description: "",
        href: "#",
        cta: "Learn more",
        className: "",
        background: (
            <AnimatedList
                className="absolute right-2 top-4 h-[300px] w-full scale-75 border-none transition-all duration-300 ease-out [mask-image:linear-gradient(to_top,transparent_10%,#000_100%)] group-hover:scale-90"/>
        ),
    },
    {
        Icon: FileTextIcon,
        name: "Amis",
        description: "",
        href: "#",
        cta: "Learn more",
        className: "col-span-2",
        background: (

            <div className="absolute flex w-full flex-col items-center justify-center overflow-hidden">
                <Marquee pauseOnHover className="[--duration:20s]">
                    {firstRow.map((review) => (
                        <ReviewCard key={review.username} {...review} />
                    ))}
                </Marquee>
                <Marquee reverse pauseOnHover className="[--duration:20s]">
                    {secondRow.map((review) => (
                        <ReviewCard key={review.username} {...review} />
                    ))}
                </Marquee>


                <div
                    className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background"></div>
                <div
                    className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background"></div>
            </div>

        ),
    },
]



export default function Homepage() {

    const [inputValue, setInputValue] = useState("");
    const [isOpen, setIsOpen] = useState(false);
    const {users} = useFetchUsers();
    const navigate = useNavigate();

   const handelValueChange = (value: string): void =>{

       setInputValue(value);
       setIsOpen(value.length > 0);

   }

   const handelFocus = ()=>{
       if(inputValue.length > 0) setIsOpen(true);
   }

    const handelBlur = () => {
        setTimeout(() => setIsOpen(false), 200)
    }

console.log(users);

    return (
        <div className="min-h-screen mx-auto p-8 overflow-auto w-full">
            <div className={"flex justify-end mb-10"}>
                <Command className={"col-span-1 col-start-4 w-80"}>
                    <CommandInput className={"outline-none"} onValueChange={handelValueChange} onFocus={handelFocus} onBlur={handelBlur} placeholder={"pseudo..."}/>
                    {isOpen &&(
                        <CommandList>
                            <CommandEmpty>Aucun resultat trouvé..</CommandEmpty>
                                {users.map((u)=>(
                                        <CommandItem key={u._id} onSelect={() => navigate(`/profile/${u._id}`)}>
                                            {u.username}
                                        </CommandItem>
                                ))}
                        </CommandList>
                    )}

                </Command>
            </div>

            <BentoGrid className="">
                {features.map((feature, idx) => (
                    <BentoCard key={idx} {...feature} />
                ))}
            </BentoGrid>
        </div>
    )
}
