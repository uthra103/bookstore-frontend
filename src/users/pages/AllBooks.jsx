import React, { useContext, useEffect, useState } from 'react'
import Header from '../components/Header'
import BookStoreFooter from '../../components/BookStoreFooter'
import { Button } from 'flowbite-react'
import { Card } from "flowbite-react";
import { Link } from 'react-router-dom';
import { getAllBooksAPI } from '../../services/allAPIs';
import { searchContext } from '../../context/SearchContextShare';

function AllBooks() {
 const {searchKey,setSearchKey} = useContext(searchContext)
 console.log(searchKey);
 
  const [token, setToken] = useState()
  const [allBooks, setAllBooks] = useState([])
 const[tempData,setTempData]= useState([])



  const getAllBooks = async (searchKey) => {

    const reqHeader = {
      Authorization: `Bearer ${token}`
    }



    try {

      const response = await getAllBooksAPI(searchKey,reqHeader)

      console.log(response);
      setAllBooks(response.data)
      setTempData(response.data)
    } catch (error) {
      console.log('ERROR' + error);

    }
  }

  const handleFilter = async(value)=>{
    console.log(tempData);
    
    console.log(value);
    console.log(tempData.filter(item =>(item.category).toLowerCase().trim() == value.toLowerCase().trim()));
    setAllBooks(tempData.filter(item =>(item.category).toLowerCase().trim()  ==value.toLowerCase().trim() ))
    
    
  }
  useEffect(() => {
    setToken(sessionStorage.getItem("token"))
    getAllBooks(searchKey)
  }, [token,searchKey])

  return (
    <div>
      <Header />
      {
        token ?
          <div>
            <h1 className='text-center mt-20 mb-5 text-4xl'>Collections</h1>
            <section className='flex justify-center items-center'>

              <input type="text" placeholder='Search' onChange={(e)=>setSearchKey(e.target.value)}/> <Button className='!bg-amber-950'
            
              >Search</Button>
            </section>
            <section className='p-20'>
              <div class="flex ...">

                <div class="w-64 flex-none ...">
                  <h1>Filters</h1>
                  <div className='my-3'>
                    <input type="radio" name="filter" id="" onClick={()=>handleFilter("Literary Fiction")}/>
                    <label htmlFor=""> Literary Fiction</label>
                  </div>
                  <div className='my-3'>
                    <input type="radio" name="filter" id=""  onClick={()=>handleFilter("Philosophy")}/>
                    <label htmlFor=""> Philosophy</label>
                  </div>
                  <div className='my-3'>
                    <input type="radio" name="filter" id="" onClick={()=>handleFilter("Thriller")}/>
                    <label htmlFor="">Thriller</label>
                  </div>
                  <div className='my-3'>
                    <input type="radio" name="filter" id="" onClick={()=>handleFilter("Romance")}/>
                    <label htmlFor=""> Romance</label>
                  </div>
                  <div className='my-3'>
                    <input type="radio" name="filter" id="" onClick={()=>handleFilter("Horror")} />
                    <label htmlFor=""> Horror</label>
                  </div>
                  <div className='my-3'>
                    <input type="radio" name="filter" id="" onClick={()=>handleFilter("Auto/Biography")}/>
                    <label htmlFor=""> Auto/Biography</label>
                  </div>
                  <div className='my-3'>
                    <input type="radio" name="filter" id="" onClick={()=>handleFilter("Self-Help")} />
                    <label htmlFor=""> Self-Help</label>
                  </div>
                  <div className='my-3'>
                    <input type="radio" name="filter" id="" onClick={()=>handleFilter("Politics")}/>
                    <label htmlFor=""> Politics</label>
                  </div>


                  <div className='my-3'>
                    <input type="radio" name="filter" id="" onClick={()=>handleFilter("No-filter")} />
                    <label htmlFor=""> No-filter</label>
                  </div>
                </div>

                <div class="flex-1 ...">
                  <div className='flex flex-wrap justify-evenly items-center'>

                    {allBooks ?
                      allBooks.map(item => (
                        <Link to={`/viewBook/${item._id}`} >
                          <Card
                            className="max-w-sm py-20 px-10 shadow-2xl border-0 m-10"
                            imgAlt="Meaningful alt text for an image that is not purely decorative"
                            style={{
                              height: '450px',
                              backgroundColor: 'wheat'
                            }}
                          >
                            <img src={item.imageUrl} style={{ height: '250px', width: '300px' }} alt="" />
                            <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                              {item.title}
                            </h5>
                            <p className="font-normal text-gray-700 dark:text-gray-400">
                              {item.abstract.slice(0, 100)}...
                            </p>
                          </Card>
                        </Link>
                      ))
                      :
                      'API ERROR'
                    }


                  </div>

                </div>
              </div>
            </section>
            <BookStoreFooter />
          </div >
          :
          <div>
            <div className="flex flex-col items-center justify-center min-h-180 gap-10">
              <div >
                <img src="https://cdn.pixabay.com/animation/2023/06/13/15/12/15-12-30-710_512.gif" alt="" className='w-20' />
              </div>
              <h3 className='text-xl '>To view more ! Please <Link to='/login' className='underline text-blue-900'>Login</Link></h3>
            </div>
          </div>
      }


    </div >
  )
}

export default AllBooks
