import React from 'react'
import Header from '../components/Header'
import BookStoreFooter from '../../components/BookStoreFooter'
import { Button } from 'flowbite-react'
import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { paymentAPI, viewBookAPI } from '../../services/allAPIs'
import { useEffect } from 'react'
import { MdToken } from 'react-icons/md'
import { loadStripe } from '@stripe/stripe-js';

function ViewBooks() {

  const [token, setToken] = useState()
  const [bookData, setBookData] = useState({})


  const param = useParams()
  const { id } = param

  const viewBook = async (id) => {
    const reqHeader = {
      Authorization: `Bearer ${token}`
    }

    try {
      const response = await viewBookAPI(id, reqHeader)
      console.log(response.data);

      setBookData(response.data);

    } catch (error) {
      console.log("Error" + error);

    }
  }

  const handlePayment = async () => {
    //alert('payment');
    console.log(bookData);

    //copy from stripe.js website - add publisher key from stripe official doc
    const stripe = await loadStripe('pk_test_51Sq7yhBPY8x5CaAyeXH1hOik2TRLrqoV4j6Bw635QqWEznxVxONCJZ7G9Oc6SCMuDGFkg1ICG2cSBxK3kg6P4o5600GvTE5zVI');
    console.log(stripe);
    //make API Call

    const reqHeader = {
      Authorization: `Bearer ${token}`
    }
    console.log(bookData);

    const reqBody = {
      bookDetails: bookData
    }

    try {
      const response = await paymentAPI(reqBody, reqHeader)
      console.log(response);
      console.log(response.data.session);
      const checkOutUrl = response.data.session.url;
      window.location.href = checkOutUrl
      const sessionId = response.data.sessionID
      stripe.initCheckout({
        sessionId: sessionId
      })


    } catch (error) {
      console.log(error);

    }


  }
  useEffect(() => {
    setToken(sessionStorage.getItem("token"))
  }, [])
  useEffect(() => {
    if (token) {
      viewBook(id);
    }
  }, [token])

  return (
    <div>
      <Header />
      <div className="flex justify-evenly flex-wrap p-20">
        <div className="w-1/3  ...">

          <img src={bookData.imageUrl} className='w-75' alt="" />

        </div>
        <div className="w-2/3 flex-block  flex-wrap ...">
          <h1>   title : {bookData.title}</h1>
          <h3 className='mt-3'>    Author : {bookData.author}</h3>
          <h4>  Price : {bookData.dprice} </h4>
          <p>   Description : {bookData.abstract}
          </p>

          <div className='flex gap-5 mt-5'>
            <Button>back</Button>
            <Button onClick={handlePayment}>Buy</Button>
          </div>
        </div>

      </div>
      <BookStoreFooter />
    </div>
  )
}

export default ViewBooks
