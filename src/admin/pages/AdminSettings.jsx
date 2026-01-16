import React from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSideBar from '../components/AdminSideBar'
import { Button, Card } from "flowbite-react";
import { useState } from 'react';
import { getAdminAPI, updateAdminAPI } from '../../services/allAPIs';
import { useEffect } from 'react';
import { serverURL } from '../../services/serverURL';
function AdminSettings() {
  const [adminData,setAdminData] = useState({
    username:'',
    password:'',
    bio:'',
    profile: ''
  })
  const [preview,setPreview] = useState()
  const [token, setToken] = useState('');

  const handleUpload = async(e)=>{

    console.log(e.target.files[0]);

  // convert to url

  const url = URL.createObjectURL(e.target.files[0])
  console.log(url);
  
  setPreview(url)
    setAdminData({...adminData,profile:e.target.files[0]})

  }
  const getAdmin = async () => {
  
      const reqHeader = {
        Authorization: `Bearer ${token}`
      }
  
      try {
  
        const response = await getAdminAPI(reqHeader)
        console.log(token);
  
      const admin = response.data[0]
        console.log(admin);
        setAdminData(admin)
        
  
      } catch (error) {
        console.log('ERROR' + error);
  
      }
    }

  const handleUpdate = async(req,res)=>{
        console.log(adminData);

        try {
           const reqHeader = {
          Authorization : `Bearer ${token}`}

          const reqBody = new FormData() 
         for(let key in adminData) { 
            reqBody.append(key,adminData[key])    
        }
        const result = await updateAdminAPI(reqBody,reqHeader)
                  console.log(result);
                  if(result.status == 200)
                    {
                      alert(result.data.message)
                    }
                    else if(result.status == 402){
                      alert(req.response.data)
                      
                  }
                  else{
                    alert("server Error")
        
                  }
          
        } catch (error) {
           console.log('Error'+ error);
        }


  }

 useEffect(() => {
    const userToken = sessionStorage.getItem("token");
    if (userToken) {
      setToken(userToken);
    
    }
  }, []);
 useEffect(() => {
    if(token){
    getAdmin()
    
    }
  }, [token])
  

  return (
   <div>
 <div>
<AdminHeader/>
    <section>
          <div class="flex  ...">
  <div class="w-64  ...">
    <AdminSideBar/>
  </div>
  <div class="w-2/3 ...">
   <div>
    <div className="min-h-screen w-full bg-white px-10 py-10">
      <h1 className="text-3xl font-semibold text-center mb-10">Settings</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Left Side - Text */}
        <div className="text-justify text-gray-700 leading-relaxed font-light">
          <p className="mb-6">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis
            id maxime quia asperiores in cupiditate voluptatum quisquam nemo
            vitae odio, facilis aperiam. Ipsum incidunt labore asperiores!
            Blanditiis soluta fuga aut? Lorem ipsum dolor sit amet consectetur
            adipisicing elit. Sed neque, facilis?
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis
            id maxime quia asperiores in cupiditate voluptatum quisquam nemo
            vitae odio, facilis aperiam. Ipsum incidunt labore asperiores!
            Blanditiis soluta fuga aut? Lorem ipsum dolor sit amet consectetur
            adipisicing elit. Sed neque, facilis, consequatur quos eveniet
            inventore ipsam beatae iure fugiat eligendi quae laborum incidunt eum
            quis, est blanditiis exercitationem velit excepturi?
          </p>
        </div>

        {/* Right Side - Profile Card */}
        <div className="bg-blue-100 p-8 rounded-lg shadow-md flex flex-col items-center">
          {/* Image Section */}
          <div className="relative w-28 h-28 mb-6">
           <label htmlFor="imageUpload">
            <input 
            
             onChange={(e)=>handleUpload(e)}
            type="file" name='imageUpload' id='imageUpload' hidden />
            
            <img src={preview? preview:`${serverURL}/uploads/${adminData.profile}`}
             alt="profile" className="w-full h-full rounded-full object-cover border border-gray-300" />
            
            
            <div 
            id='imageUpload' className="absolute bottom-2 right-2 bg-yellow-400 text-white p-2 rounded-full hover:bg-yellow-500 transition">
              ✏️
            </div>
           </label>
          </div>

          {/* Input Fields */}
          <div className="w-full flex flex-col gap-4 mb-6">
            <input
            value={adminData.username}
            onChange={(e)=> setAdminData({...adminData,username:e.target.value})}
              type="text"
              placeholder="Ann"
              className="w-full p-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <input
            value={adminData.password}
             onChange={(e)=> setAdminData({...adminData,password:e.target.value})}
              type="password"
              placeholder="admin123"
              className="w-full p-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <input
              type="text"
              value={adminData.bio}
              onChange={(e)=> setAdminData({...adminData,bio:e.target.value})}
              placeholder="admin123"
              className="w-full p-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-4 w-full justify-center">
            <button className="bg-orange-500 hover:bg-orange-600 text-white font-medium px-6 py-2 rounded-md transition">
              Reset
            </button>
            <button 
            onClick={handleUpdate}
            className="bg-green-600 hover:bg-green-700 text-white font-medium px-6 py-2 rounded-md transition">
              Update
            </button>
          </div>
        </div>
      </div>
    </div>
   </div>
  </div>
</div>
    </section>
    </div>
    </div>
  )
}

export default AdminSettings
