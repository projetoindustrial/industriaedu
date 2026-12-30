// Card "Você sabia?": sorteia um fato histórico industrial (data/cards.json).
import { useState } from "react";
import { C, btn } from "../theme/tokens.js";
import cards from "../data/cards.json";

// Nome e cor de cada tema: a cor tinge o fundo, a borda e o rótulo.
const TEMAS = {
  rolamentos:["Rolamentos","#f6a44c"], hidraulica:["Hidráulica","#4ea8ff"],
  pneumatica:["Pneumática","#5fd4e6"], vapor:["Vapor","#c9ced6"],
  petroleo:["Petróleo","#d9a066"], petroquimica:["Petroquímica","#c084fc"],
  polimeros:["Polímeros","#f472b6"], espectroscopia:["Espectroscopia","#a5a8ff"],
  quimica:["Química","#4ade80"], metalurgia:["Metalurgia","#f87171"],
  automacao:["Automação","#2dd4bf"], seguranca:["Segurança","#facc15"],
  instrumentacao:["Instrumentação","#a3e635"], industria_brasil:["Indústria brasileira","#34d399"],
  tubulacoes:["Tubulações e válvulas","#38bdf8"], manutencao:["Lubrificação e manutenção","#fb923c"],
  profissoes:["Profissões","#e879f9"],
};

const visiveis = cards.filter(c => c.status !== "revisar");
const sortear = atual => {
  const outros = visiveis.filter(c => c !== atual);
  return outros[Math.floor(Math.random() * outros.length)];
};

export function CardHistoria(){
  const [card, setCard] = useState(() => sortear());
  const [tema, cor] = TEMAS[card.tema] || ["História", C.social];
  return (
    <div style={{background:`linear-gradient(${cor}1f,${cor}1f),${C.surface}`,border:`1px solid ${cor}66`,borderRadius:10,padding:"14px 16px",minHeight:169,boxSizing:"border-box",display:"flex",flexDirection:"column",marginBottom:36}}>
      <div style={{fontSize:10,letterSpacing:2,color:cor,textTransform:"uppercase",marginBottom:6}}>Você sabia? · {tema}</div>
      <div style={{fontSize:14,fontWeight:700,color:C.heading,marginBottom:6}}>{card.titulo}</div>
      <p style={{margin:"0 0 10px",fontSize:12,color:C.dim,lineHeight:1.6}}>{card.texto}</p>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,marginTop:"auto"}}>
        <a href={card.fonte} target="_blank" rel="noopener noreferrer" style={{fontSize:11,color:C.tech}}>Fonte</a>
        <button onClick={() => setCard(sortear(card))} style={{...btn(C.surface,C.dim),fontSize:11}}>Outro</button>
      </div>
    </div>
  );
}
