// Card "Você sabia?": sorteia um fato histórico industrial (data/cards.json).
import { useState } from "react";
import { C, btn } from "../theme/tokens.js";
import cards from "../data/cards.json";

const visiveis = cards.filter(c => c.status !== "revisar");
const sortear = atual => {
  const outros = visiveis.filter(c => c !== atual);
  return outros[Math.floor(Math.random() * outros.length)];
};

export function CardHistoria(){
  const [card, setCard] = useState(() => sortear());
  return (
    <div style={{background:C.surface,border:`1px solid ${C.purple}44`,borderRadius:10,padding:"14px 16px",marginBottom:36}}>
      <div style={{fontSize:10,letterSpacing:2,color:C.social,textTransform:"uppercase",marginBottom:6}}>Você sabia?</div>
      <div style={{fontSize:14,fontWeight:700,color:C.heading,marginBottom:6}}>{card.titulo}</div>
      <p style={{margin:"0 0 10px",fontSize:12,color:C.dim,lineHeight:1.6}}>{card.texto}</p>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:10}}>
        <a href={card.fonte} target="_blank" rel="noopener noreferrer" style={{fontSize:11,color:C.tech}}>Fonte</a>
        <button onClick={() => setCard(sortear(card))} style={{...btn(C.surface,C.dim),fontSize:11}}>Outro</button>
      </div>
    </div>
  );
}
