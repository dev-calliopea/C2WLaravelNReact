/* eslint-disable react-hooks/rules-of-hooks */
import { Box, Flex, Spacer, Heading, HStack, Button } from '@chakra-ui/react';
// Importation Link & cookies
import { Link as ReactRouterLink, useNavigate } from 'react-router-dom'
import { Link as ChakraLink } from '@chakra-ui/react'
import Cookies from 'js-cookie';
import { MdAdminPanelSettings } from "react-icons/md";
import { useState } from 'react';



function navBar(){
    const [isAdmin] = useState(Cookies.get('admin') === 'true');

    const handleClick = () => logout();
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const navigate = useNavigate();
    const adminPanel = ()=>{
      navigate("/admin")
    }

    const logout = () => {
      console.log("logout");
      Cookies.remove('token');
      Cookies.remove('userId');
      Cookies.remove('admin');

      navigate("/login");
  }


    return(
        <Box 
        p='4' 
        bg='white' 
        border='1px' 
        borderColor='gray.200'>

            <Flex alignItems="center">
                <Heading size="md">Logo</Heading>
                <Spacer/>
                <HStack spacing="4">
                    <ChakraLink as={ReactRouterLink} to='/products'>
                      Nos produits
                    </ChakraLink>
                    <ChakraLink as={ReactRouterLink} to='/account'>
                      Votre compte
                    </ChakraLink>
                    <Spacer />
                    {isAdmin ? (
                      <Button
                      leftIcon={<MdAdminPanelSettings />}
                      color="gray.600"
                      colorScheme="gray"
                      size="sm"
                      boxShadow="sm"
                      onClick={adminPanel}
                      >
                        Admin
                      </Button>
                    ) : null}
                    <Spacer/>
                    <Button colorScheme='red' size='sm' variant="outline" onClick={handleClick}>
                        Déconnexion
                    </Button>
                </HStack>
            </Flex>
        </Box>
    )
}

export default navBar;