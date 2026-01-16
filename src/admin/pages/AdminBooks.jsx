import React from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSideBar from '../components/AdminSideBar'
import { Button, Card } from "flowbite-react";
import { TabItem, Tabs } from "flowbite-react";
import { HiAdjustments, HiClipboardList, HiUserCircle } from "react-icons/hi";
import { MdDashboard } from "react-icons/md";
import { useState } from 'react';
import { getAdminAllBooksAPI, getAllBooksAPI, getUserAPI } from '../../services/allAPIs';
import { useEffect } from 'react';

function AdminBooks() {

  // get-users

  const [token, setToken] = useState('')
  const [allBooks, setAllBooks] = useState([])
  const [userData, setUserData] = useState([])
  const [adminDetails,setAdminDetails]= useState({})

  const getAllUsers = async () => {

    const reqHeader = {
      Authorization: `Bearer ${token}`
    }

    try {

      const response = await getUserAPI(reqHeader)

      console.log(response);
      setUserData(response.data)
    } catch (error) {
      console.log('ERROR' + error);

    }
  }
  const getAllBooks = async () => {

    const reqHeader = {
      Authorization: `Bearer ${token}`
    }

    try {

      const response = await getAdminAllBooksAPI(reqHeader)
      console.log(token);


      console.log(response);
      setAllBooks(response.data)
      console.log(allBooks);
      

    } catch (error) {
      console.log('ERROR' + error);

    }
  }

  useEffect(() => {
    setToken(sessionStorage.getItem("token"))
    setAdminDetails(sessionStorage.getItem(JSON.parse('userDetails')))

  }, [])

  useEffect(() => {
    if(token){
    getAllUsers()
    getAllBooks()
    }
  }, [token])


  return (
    <div>
      <div>
        <AdminHeader />
        <section>
          <div class="flex  ...">
            <div class="w-64  ...">
              <AdminSideBar />
            </div>
            <div class="w-2/3 ...">
              <div>
                <h1 className='text-center text-2xl my-5'> All books</h1>
                <div className="ps-10">
                  <Tabs aria-label="Full width tabs" variant="fullWidth">
                    <TabItem active title="BookList" icon={HiUserCircle}>

                      <div class="flex flex-wrap ">
                        {allBooks.map((item,index) => {
                          return(
                          <div class="basis-2xs" key={index}>
                            <Card
                              className="w-70 h-100  m-5 !bg-amber-50"     >

                              <img src={item.imageUrl} width={'150px'} alt="" />

                              <h5 className=" font-bold tracking-tight text-gray-900">
                                {item.title} 
                                <br />
                                <span className='text-green-500'>{item.dprice}</span>
                                <br />
                                
                                <span className='text-red-500 line-through'>MRP: {item.price} </span>
                              </h5>

                            </Card>
                          </div>)
                        })}

                      </div>

                    </TabItem>
                    <TabItem title="Users" icon={MdDashboard}>
                      <div class="flex flex-wrap ">
                        {userData ? userData.map((item) => (
                          <div class="basis-2xs">
                            <Card
                              className="flex justify-evenly w-70 m-5 !bg-amber-50"     >
                              <div className='basis-4xs'>
                                <p>ID : {item._id}</p>
                                {item.profile ?
                                  <img src={item.profile} alt="profile"
                                    width="100px"
                                    className="rounded-full" />
                                  :
                                  <img src="https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_1280.png"
                                    width="100px"
                                    className="rounded-full"
                                    alt="profile" />
                                }

                              </div>
                              <div className='basis-4xs'>
                                <h5 className=" font-bold tracking-tight text-gray-900">
                                  {item.username}
                                </h5>
                                <h6>{item.email}</h6>
                              </div>

                            </Card>

                          </div>
                        ))
                          :
                          ''
                        }


                      </div>
                    </TabItem>
                  </Tabs>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default AdminBooks
