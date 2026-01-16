
import React, { useEffect } from 'react'
import { Button, Drawer, DrawerHeader, DrawerItems, Label, Textarea, TextInput } from "flowbite-react";
import { useState } from "react";
import { HiEnvelope } from "react-icons/hi2";
import { FaUserEdit } from "react-icons/fa";
import { updateUserAPI } from '../../services/allAPIs';
function EditProfile() {
  const [isOpen, setIsOpen] = useState(false);

  const handleClose = () => setIsOpen(false);

  const [token, setToken] = useState('');
  const [userDetails, setUserDetails] = useState({
  });
  const [userData, setUserData] = useState({
    username: '',
    email: '',
    password: '',
    role: '',
    profile: ''

  })

  const updateUser = async (req, res) => {
    console.log(userData);

    try {
      const reqHeader = {
        Authorization: `Bearer ${token}`
      }

      const reqBody = new FormData()
      for (let key in userData) {
        reqBody.append(key, userData[key])
      }
      const result = await updateUserAPI(reqBody, reqHeader)
      console.log(result);
      if (result.status == 200) {
        alert(result.data.message)
      }
      else if (result.status == 402) {
        alert(req.response.data)

      }
      else {
        alert("server Error")

      }

    } catch (error) {
      console.log('Error' + error);
    }


  }


  useEffect(() => {
    const userToken = sessionStorage.getItem("token");
    const userData = JSON.parse(sessionStorage.getItem("userDetails"));

    if (userToken) {
      setToken(userToken);
      setUserDetails(userData);
    }
  }, [token]);
  return (
    <div>

      <Button onClick={() => setIsOpen(true)} className='me-35 !bg-amber-950 border-2'><FaUserEdit /></Button>

      <Drawer open={isOpen} onClose={handleClose} className='!bg-amber-950'>
        <DrawerHeader title="Update Profile" />
        <FaUserEdit className='text-amber-950' />
        <DrawerItems>
          <form action="#">
            <div className='relative'>
              {
                token ?
                  (
                    <img
                      src={userDetails.profile}
                      alt="profile"
                      width="160px"
                      referrerPolicy="no-referrer"
                      className="rounded-full"
                    />
                  ) : (
                    <img src="https://flowbite.com/docs/images/people/profile-picture-5.jpg" alt="" width="160px" className="rounded-full" />
                  )
              }
              <Button className='relative -top-10 left-45 !bg-amber-50'><FaUserEdit className='text-amber-950' /></Button >

            </div>
            <div className="mb-6 mt-3">
              <Label className="mb-2 block" onChange={(e) => setUserData({ ...userData })}>
                {userDetails.username}
              </Label>
              <TextInput placeholder="Name" type="text" style={{ backgroundColor: 'wheat' }}
                value={userDetails.username}
              />
            </div>
            <div className="mb-6">
              <Label htmlFor="subject" className="mb-2 block">
                {userDetails.password}
              </Label>
              <TextInput id="subject" type='password' name="subject" style={{ backgroundColor: 'wheat' }} />
            </div>
            <div className="mb-6">
              <Label htmlFor="subject" className="mb-2 block">
                Confirm Password
              </Label>
              <TextInput id="subject" type='password' name="subject" style={{ backgroundColor: 'wheat' }} />
            </div>
            <div className="mb-6">
              <Label htmlFor="message" className="mb-2 block">
                {userDetails.role}
              </Label>
              <Textarea id="message" name="message" placeholder="Book Store User" rows={4} style={{ backgroundColor: 'wheat' }} />
            </div>
            <div className="mb-6 flex justify-evenly">
              <Button type="submit" className='!text-amber-950 !bg-amber-50' onClick={updateUser}>
                Update
              </Button>
              <Button type="submit" className='!text-amber-950 !bg-amber-50' >
                Reset
              </Button>
            </div>
            <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
              <a href="mailto:info@company.com" className="hover:underline">
                fadedInk.com
              </a>
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              <a href="tel:2124567890" className="hover:underline">
                +91 212-456-7890
              </a>
            </p>
          </form>
        </DrawerItems>
      </Drawer>


    </div>
  )
}

export default EditProfile
