/* eslint-disable react-hooks/rules-of-hooks */
import axios from "axios";
import { api_url } from "../utils/url";
import NavBar from "./NavBar"
import { useEffect, useState } from "react";
import {
    Table,
    Thead,
    Tbody,
    Tr,
    Th,
    Td,
    TableCaption,
    TableContainer,
    CircularProgress,
    Box,
    AbsoluteCenter,
  } from '@chakra-ui/react'
import Product from "./Interface/product"
import { Link as ReactRouterLink } from 'react-router-dom'
import { Link as ChakraLink } from '@chakra-ui/react'

function products(){
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);


    const getProducts = async () => {
        const url = `${api_url}products`;

        try {
          const response = await axios.get<Product[]>(url);
          if (response.status === 200) {
            console.log(response.data);
            
            return response.data; 
          } else {
            throw new Error('Erreur get products');
          }
        } catch (error) {
          console.error('Erreur :', error);
          throw error; 
        }
      };

      useEffect(() => {
        const fetchProducts = async () => {
          try {
            const productList = await getProducts();
            setProducts(productList);
            setLoading(false); 
          } catch (error) {
            console.error("Erreur lors de la récupération des produits:", error);
            setLoading(false); 
          }
        };
    
        fetchProducts();
      }, []);
    
      return (
        <>
          <NavBar />
          {loading ? (
            <Box position='relative' h='100px'>
            <AbsoluteCenter  p='4' axis='both'>
            <CircularProgress isIndeterminate color="gray.300" />
            </AbsoluteCenter>
          </Box>
          ) : (
            <TableContainer>
              <Table variant="striped" colorScheme="gray">
                <TableCaption>Liste des produits</TableCaption>
                <Thead>
                  <Tr>
                    <Th>Nom du produit</Th>
                    <Th>Prix</Th>
                  </Tr>
                </Thead>
                <Tbody>
                  {products.map((product) => (
                    <Tr key={product.id}>
                      <Td>
                      <ChakraLink color="teal" as={ReactRouterLink} to={`/product-detail/${product.id}`}>
                        {product.name}
                      </ChakraLink>
                      </Td>
                      <Td>{product.price} €</Td>
                    </Tr>
                  ))}
                </Tbody>
              </Table>
            </TableContainer>
          )}
        </>
      );
    }
    
    export default products;