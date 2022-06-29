import React from 'react'
import { v4 } from 'uuid'

export default function DropDown({ main, items }) {
    return (
        <>
            <div id="propic">
                <div id="pic">{main} &#9660;</div>
                <div id="drop">{items.map(item => <div key={v4()}>{item}</div>)}</div>
            </div>

            <style jsx>{`
                #pic {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    height: 100%;
                    width: 100%;
                }
                #propic {
                    padding: 1ch 0;
                    width: 100%;
                    height: 100%;
                    
                    }
                #propic:hover{
                    z-index: 100;
                    background-color: #f5f5f5;
                    border: 1px solid #ccc;
                }
                #propic:hover #drop , #drop:hover{
                    z-index: 200;
                    background-color: #f5f5f5;
                    display: grid;
                    gap: 0 1em;
                    cursor: pointer;
                    top: 89%;
                    opacity: 1;
                }
                #drop {
                    display: grid;
                    position: absolute;
                    right: 0.5em;
                    top: 70%;
                    opacity: 0;
                    border: 0.5px solid #ccc;
                    height: max-content;
                    padding-bottom: 0;
                    width: 20ch;
                    transition: all 0.5s;
                }
                #drop>*{
                    font-size: large;
                    padding:0.6em 0.4em;
                    border-bottom: 1px solid #ccc;
                    transition: all 0.5s;
                }
                #drop > *:hover{
                    background-color: #b9c5e7;
                }

                `}</style>
        </>
    )
}
