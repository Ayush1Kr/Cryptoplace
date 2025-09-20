/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-refresh/only-export-components */
import { createContext, useEffect, useState } from "react";

export const Coincontext= createContext();

const Coincontextprovider=(props)=>{
    const [allcoin,setallcoin]= useState([]);
    const [currency,setcurrency] = useState({
        name: "usd",
        symbol:"$"
    })

    const fetchcoin=()=>{
        const options = {
        method: 'GET',
        headers: {accept: 'application/json', 'x-cg-demo-api-key': 'CG-iLzytw6LxNcLMnC8fgUDSU9r'}
        };

        fetch(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=${currency.name}`, options)
        .then(res => res.json())
        .then(res => setallcoin(res))
        .catch(err => console.error(err));
    }
    useEffect(()=>{
        fetchcoin();
    },[currency])

    const contextvalue={
        allcoin,currency,setcurrency
    }
    return(
        <Coincontext.Provider value={contextvalue}>
            {props.children}
        </Coincontext.Provider>
    )
}

export default Coincontextprovider