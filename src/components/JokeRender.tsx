
import type { Joke } from "./types";
import styled from "styled-components";


const JokesDiv = styled.div`
  text-align: center;
  background-color: #CBC3E3;
  padding: 5%;
  height: 100vh;
`;

export const JokeText = styled.p`
  padding: 5%;              
  font-family: "Comic Sans MS", "Brush Script MT", cursive; 
  color: #333;                
  background-color: rgba(255, 244, 230, 0.46);  
`;

export const JokeImg = styled.img`
  max-width: 100%;
  height: 10vh;
  margin: 2%;
  border-radius: 2%;
`;



export default function JokeRender(props: { data: Joke[] }) {
  return (
    <>
      {props.data.map((joke: Joke) => (
        <JokesDiv key={joke.id}>
          <JokeImg src={joke.icon_url} alt="Chuck Norris" />
          <JokeText>{joke.value}</JokeText>
        </JokesDiv>
      ))}
    </>
  );
}