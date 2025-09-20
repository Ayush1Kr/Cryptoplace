/* eslint-disable react-hooks/exhaustive-deps */
import React, { useContext, useEffect, useState } from 'react'
import './Coin.css'
import { useParams} from 'react-router-dom'
import { Coincontext } from '../../context/Context';
import Linechart from '../../component/LInechart/Linechart';

const Coin = () => {

    const {coinId} = useParams();
    const [coindata ,setcoin] = useState();
    const [historicaldata,sethistoricaldata] = useState();
    const {currency} = useContext(Coincontext);

    const fetchdata=async()=>{
        
        const options = {
        method: 'GET',
        headers: {accept: 'application/json', 'x-cg-demo-api-key': 'CG-iLzytw6LxNcLMnC8fgUDSU9r'}
        };
        
        fetch(`https://api.coingecko.com/api/v3/coins/${coinId}`, options)
        .then(res => res.json())
        .then(res => setcoin(res))
        .catch(err => console.error(err));
    }

    const fetchhistorical = async()=>{
        const options = {
        method: 'GET',
        headers: {accept: 'application/json', 'x-cg-demo-api-key': 'CG-iLzytw6LxNcLMnC8fgUDSU9r'}
        };

        fetch(`https://api.coingecko.com/api/v3/coins/${coinId}/market_chart?vs_currency=${currency.name}&days=10&interval=daily`, options)
        .then(res => res.json())
        .then(res => sethistoricaldata(res))
        .catch(err => console.error(err));
    }

    useEffect(()=>{
        fetchdata();
        fetchhistorical();
    },[currency])

  if(coindata&&historicaldata)
  {
    return (
        <div className='coin'>
            <div className="coin-name">
                <img src={coindata.image.large} alt="" />
                <p><b>{coindata.name} ({coindata.symbol.toUpperCase()})</b></p>
            </div>
            <div className="coin-chart">
                <Linechart historicaldata={historicaldata}/>
            </div>
            <div className="coin-info">
                <ul>
                    <li>Crypto Market Rank</li>
                    <li>{coindata.market_cap_rank}</li>
                </ul>
                <ul>
                    <li>Current Price</li>
                    <li>{currency.symbol} {coindata.market_data.current_price[currency.name].toLocaleString()}
                    </li>
                </ul>
                <ul>
                    <li>Current Price</li>
                    <li>{currency.symbol} {coindata.market_data.market_cap[currency.name].toLocaleString()}
                    </li>
                </ul>
                <ul>
                    <li>24 Hour high</li>
                    <li>{currency.symbol} {coindata.market_data.high_24h[currency.name].toLocaleString()}</li>
                </ul>
                <ul>
                    <li>24 Hour low</li>
                    <li>{currency.symbol} {coindata.market_data.low_24h[currency.name].toLocaleString()}</li>
                </ul>
            </div>
        </div>
    )
  }
  else{
    return(
        <div className="spineer">
            <div className="spin"></div>
        </div>
    )
  }
}

export default Coin