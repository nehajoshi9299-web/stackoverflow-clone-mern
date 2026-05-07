import React from "react";
import './Tags.css'
import LeftSidebar from "../../components/LeftSidebar/LeftSidebar";
import TagsList from './TagsList'

const Tags = () => {

const tagsList = [{
    id: 1,
    tagName: "javascript",
    tagDesc: "JavaScript (JS) is a lightweight, interpreted, or just-in-time compiled programming language with first-class functions."
},{
    id: 2,
    tagName: "python",
    tagDesc: "Python is an interpreted, object-oriented, high-level programming language with dynamic semantics."
},{
    id: 3,
    tagName: "C#",
    tagDesc: "C# (pronounced 'see sharp') is a high level, statically typed, multiple paradigm programming lanaguage."
},{
    id: 4,
    tagName: "java",
    tagDesc: "Java is a programming language and computing platform first released by Sun Microsystems in 1995."
},{
    id: 5,
    tagName: "php",
    tagDesc: "PHP (recursive acronym for PHP: Hypertext Preprocessor ) is a widely-used open source general-purpose scripting language."
},{
    id: 6,
    tagName: "html",
    tagDesc: "HTML (hyper text markup language) is a markup language for creating webpages."
},{
    id: 7,
    tagName: "android",
    tagDesc: "The Android operating system is a mobile operating system that was developed by Google (GOOGLE​) to be primarily used for touchscreen devices, cell phones, and tablets."
},{
    id: 8,
    tagName: "Css",
    tagDesc: "css is a represtation style sheet language and decribing the look and feel of the webpages."
},{
    id: 9,
    tagName: "Reactjs",
    tagDesc: "React is a javascript library for building user interfaces."
},{
    id: 10,
    tagName: "node.js",
    tagDesc: "node js is an event based, non blocking, asynchronous I/O."
}]



    return(
        <div className="home-container-1">
         <LeftSidebar />
         <div className="home-container-2">
            <h1 className="tags-h1">Tags</h1>
            <p className="tags-p">A Tags is Keyword or label that categories your question with other, similar questions.</p>
            <p className="tags-p">using the right tags makes it easier for other to find and answer your question.</p>
        <div className="tags-list-container">
            {
                tagsList.map((tag) => (
                    <TagsList tag={tag} key={tagsList.id}/>
                ))
            }
        </div>
        </div>   
        </div>
    )
}

export default Tags