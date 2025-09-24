import React from "react";
import { Button, Link as ChakraLink } from "@chakra-ui/react";
import { Link as ReactRouterLink } from "react-router-dom";
import { FaUserEdit } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";


import NavBar from "../NavBar";

function Admin() {
  return (
    <>
      <NavBar />
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <ChakraLink as={ReactRouterLink} to="/admin/product">
          <Button m={2} colorScheme="teal" size="lg" rightIcon={<FaShoppingCart />}>
            Gestion des Produits
          </Button>
        </ChakraLink>
        <ChakraLink as={ReactRouterLink} to="/admin/user">
          <Button m={2} colorScheme="blue" size="lg" rightIcon={<FaUserEdit />}>
            Gestion des Utilisateurs
          </Button>
        </ChakraLink>
      </div>
    </>
  );
}

export default Admin;
