import React, { useEffect, useState } from "react";
import {
  Avatar,
  Button,
  Dropdown,
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarToggle,
} from "flowbite-react";
import { Link } from "react-router-dom";

function Header() {
  const [token, setToken] = useState('');
  const [userDetails, setUserDetails] = useState({});

  useEffect(() => {
    const userToken = sessionStorage.getItem("token");
    const userData = JSON.parse(sessionStorage.getItem("userDetails"));

    if (userToken) {
      setToken(userToken);
      setUserDetails(userData);
    }
  }, [token]);

  return (
    <Navbar fluid className="!bg-amber-950">
      <NavbarBrand href="/">
        <img
          src="https://i.pinimg.com/originals/bc/1a/23/bc1a23a1c2d923fe99cf49a673fe17fa.png"
          className="mr-3 h-6 sm:h-9"
          alt="logo"
        />
        <span className="self-center text-xl text-amber-50">
          Faded Ink
        </span>
      </NavbarBrand>

      <div className="flex md:order-2">
        {token ? (
          <Dropdown
            arrowIcon={false}
            inline
            label={
              token?
              (
                <img
                  src={userDetails.profile}
                  alt="profile"
                  width="50"
                  referrerPolicy="no-referrer"
                  className="rounded-full"
                />
              ) : (
               <img src="https://flowbite.com/docs/images/people/profile-picture-5.jpg" alt="" width="160px"  className="rounded-full" />
              )
            }
          >
            <DropdownHeader>
              <span className="block text-sm">{userDetails?.username}</span>
              <span className="block text-sm truncate">
                {userDetails?.email}
              </span>
            </DropdownHeader>

            <Link to="/profile">
              <DropdownItem>Dashboard</DropdownItem>
            </Link>

            <DropdownDivider />

            <DropdownItem
              onClick={() => {
                sessionStorage.clear();
                setToken(null);
              }}
            >
              Sign out
            </DropdownItem>
          </Dropdown>
        ) : (
          <Link to="/login">
            <Button className="!bg-amber-50 text-amber-950 mx-3">
              Login
            </Button>
          </Link>
        )}

        <NavbarToggle />
      </div>

      <NavbarCollapse>
        <Link to="/" className="text-amber-50">Home</Link>
        <Link to="/allBooks" className="text-amber-50">Books</Link>
        <Link to="/careers" className="text-amber-50">Careers</Link>
        <Link to="/contact" className="text-amber-50">Contact</Link>
      </NavbarCollapse>
    </Navbar>
  );
}

export default Header;
