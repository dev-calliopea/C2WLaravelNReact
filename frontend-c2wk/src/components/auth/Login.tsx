/* eslint-disable react-hooks/rules-of-hooks */
import {
    FormControl,
    Input,
    VStack,
    Center,
    InputGroup,
    Button,
    InputRightElement,
    InputLeftElement,
    Box,
    Alert,
    AlertIcon,
    Text,
  } from '@chakra-ui/react'
// Importation Link & cookies
import { Link as ReactRouterLink } from 'react-router-dom'
import { Link as ChakraLink } from '@chakra-ui/react'
import Cookies from 'js-cookie';
// Importation Axios & Formik, url_api
import { Form, Formik } from 'formik';
import axios from "axios";
import {api_url} from "../../utils/url"
// Imporattion des hooks
import { useState } from 'react';
import { useNavigate } from "react-router-dom";
// Importation des icons
import { BiLogIn } from "react-icons/bi";
import { EmailIcon, LockIcon } from "@chakra-ui/icons";
import { LiaEyeSolid,LiaEyeSlashSolid } from "react-icons/lia";




function login () {
    const [show, setShow] = useState(false)
    const handleClick = () => setShow(!show)
    const [showAlert, setShowAlert] = useState(false);
    const navigate = useNavigate();


    const handleSubmit = (values: { login: string; mdp: string; } ) => {
      onSubmit(values);
      
    };

    const onSubmit = async (values: { login: string; mdp: string }) => {
      const formData = new FormData();
      formData.append("email", values.login); 
      formData.append("password", values.mdp);
    
      const url = `${api_url}login`;
    
      try {
        const response = await axios.post(url, formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
    
        if (response.status === 200 ) {
          console.log("connection Ok");
          const token = response.data.authorization.token;
          const admin = response.data.authorization.admin;
          const userId = response.data.user.id;

          Cookies.set('token', token);
          Cookies.set('admin', admin);
          Cookies.set('userId', userId);
          navigate("/home");
        } else {
          console.log("Identifiants incorrects");
          setShowAlert(true);
        }
      } catch (error) {
        console.log("erreur", error);
      }
    };

    return(
        <>
        {showAlert && (
        <Box pos="absolute" top="235" width={"100%"}>
          <Alert status="error">
            <AlertIcon />
            Identifiants de connexion incorrects !{" "}
          </Alert>
        </Box>
      )}

        <VStack height="100vh">
        <Text fontSize='5xl' color='teal' py={10}>Connectez vous !</Text>
          <Center>
          <Formik
              initialValues={{ login: "", mdp: "" }}
              onSubmit={(values) => handleSubmit(values)}
            >
              {({ values,handleChange }) => (
                <Form>
                  <VStack height="100%" spacing={10} py={8}>
                    <FormControl>
                      <InputGroup>
                      <InputLeftElement
                          pointerEvents="none"
                          children={<EmailIcon color="grey.500" />}
                        />
                        <Input
                          size="lg"
                          variant="filled"
                          placeholder="Email"
                          name="login"
                          id="login"
                          onChange={handleChange}
                          value={values.login}
                          type="text"
                          boxShadow="sm"
                          width="100%"
                        />
                      </InputGroup>
                    </FormControl>

                    <FormControl>
                      <InputGroup>
                      <InputLeftElement
                          pointerEvents="none"
                          children={<LockIcon color="grey.500" />}
                        />
                        <Input
                          size="lg"
                          variant="filled"
                          placeholder="Mot de passe"
                          name="mdp"
                          id="mdp"
                          onChange={handleChange}
                          value={values.mdp}
                          type={show ? 'text' : 'password'}
                          boxShadow="sm"
                          width="100%"
                        />
                        <InputRightElement width='4.5rem'>
                          <Button h='1.75rem' size='sm' onClick={handleClick}>
                            {show ? <LiaEyeSlashSolid/> : <LiaEyeSolid/>}
                          </Button>
                        </InputRightElement>
                      </InputGroup>
                    </FormControl>

                    <Button
                      leftIcon={<BiLogIn />}
                      color="green.600"
                      colorScheme="gray"
                      size="lg"
                      type="submit"
                      boxShadow="sm"
                    >
                      Se Connecter
                    </Button>
                  </VStack>
                </Form>
              )}
            </Formik>
          </Center>
            <Text>
              Pas de compte ? {" "}
            <ChakraLink color='teal.500' as={ReactRouterLink} to='/register'>
              Enregistrez vous ici.
            </ChakraLink>
            </Text>
        </VStack>
        </>
       );
}

export default login;