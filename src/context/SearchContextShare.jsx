import React, { createContext, useState } from 'react'


//1. create context
export const searchContext = createContext()

function SearchContextShare({children}) {
    //2.  create global state
    const [searchKey,setSearchKey]= useState()
  return (
    //provide context using .provider
    <searchContext.Provider value={{searchKey,setSearchKey}}>
      {
        children //applies to app and child components
      }
    </searchContext.Provider>
  )
}

export default SearchContextShare
