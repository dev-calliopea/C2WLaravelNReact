/* eslint-disable react-hooks/rules-of-hooks */
import { useParams } from "react-router-dom";
import axios from "axios";
import { api_url } from "../utils/url";
import NavBar from "./NavBar"
import { useEffect, useState } from "react";
import {  Box, Card, Image,CardBody,Heading,Stack,Text,CardFooter,Button, CircularProgress,AbsoluteCenter } from "@chakra-ui/react";
import Product from "./Interface/product";



function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product>();



    const getProduct = async () => {
        const url = `${api_url}products/${id}`;

        try {
          const response = await axios.get<Product>(url);
          if (response.status === 200) {
            console.log(response.data);
            
            return response.data; 
          } else {
            throw new Error('Erreur get product');
          }
        } catch (error) {
          console.error('Erreur :', error);
          throw error; 
        }
      };

      useEffect(() => {
        const fetchProduct = async () => {
          try {
            const product = await getProduct();
            setProduct(product);
          } catch (error) {
            console.error("Erreur lors de la récupération du produit:", error);
          }
        };
    
        fetchProduct();
      }, [id]);

  return (
    <>
    <NavBar />
    {!product ? (
       <Box position='relative' h='100px'>
       <AbsoluteCenter  p='4' axis='both'>
       <CircularProgress isIndeterminate color="gray.300" />
       </AbsoluteCenter>
     </Box>
   ) : (
      <Box
          display="flex"
          alignItems="center"
          justifyContent="center"
          marginTop={6}
        >    
          <Card
            direction={{ base: 'column', sm: 'row' }}
            overflow='hidden'
            variant='outline'
            boxShadow='lg' 
            p='6' 
            rounded='md'>
                <Image
                objectFit='cover'
                maxW={{ base: '100%', sm: '200px' }}
                src='https://images.unsplash.com/photo-1667489022797-ab608913feeb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxlZGl0b3JpYWwtZmVlZHw5fHx8ZW58MHx8fHw%3D&auto=format&fit=crop&w=800&q=60'                
                alt={`${product.name}`}
                rounded={'md'}
                />
                <Stack>
                    <CardBody>
                        <Heading size='md'>{id} - {product.name}</Heading>
                        <Text py='2'>
                        {product.description}
                        </Text>
                        <Text py='2'>
                        {product.price} €
                        </Text>
                    </CardBody>
                    <CardFooter>
                        <Button marginStart={12} shadow="sm" variant='solid' colorScheme='gray'>
                        Commander
                        </Button>
                    </CardFooter>
                </Stack>
          </Card>
      </Box>
    )}
    </>
  );
}

export default ProductDetail;
