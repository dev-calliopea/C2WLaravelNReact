/* eslint-disable react-hooks/rules-of-hooks */
import { Button, Center, FormControl, Input, InputGroup, InputLeftElement, InputRightElement, Text, VStack } from "@chakra-ui/react";
// Importation react hooks
import { useState } from "react";
import { useNavigate } from "react-router-dom";
// Importation Link & cookies
import { Link as ReactRouterLink } from 'react-router-dom'
import { Link as ChakraLink } from '@chakra-ui/react'
import Cookies from 'js-cookie';
// Importation Icons
import { SiReacthookform } from "react-icons/si";
import { EmailIcon, LockIcon } from "@chakra-ui/icons";
import { LiaEyeSlashSolid, LiaEyeSolid } from "react-icons/lia";
// Importation Formik, axios & api_url
import { api_url } from "../../utils/url";
import axios from "axios";
import { Form, Formik } from "formik";




function register (){
    const [show, setShow] = useState(false)
    const handleClick = () => setShow(!show)
    const navigate = useNavigate();


    const handleSubmit = (values: { login: string; mdp: string; last_name: string; first_name: string; } ) => {
      onSubmit(values);
      
    };

    const onSubmit = async (values: {last_name: string; first_name: string; login: string; mdp: string }) => {
      const formData = new FormData();
      formData.append("email", values.login); 
      formData.append("password", values.mdp);
      formData.append("first_name", values.first_name);
      formData.append("last_name", values.last_name);


    
      const url = `${api_url}register`;
    
      try {
        const response = await axios.post(url, formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
    
        if (response.status === 200 ) {
          console.log("register Ok")
          const token = response.data.authorization.token;
          const admin = response.data.authorization.admin;
          const userId = response.data.user.id;

          Cookies.set('token', token);
          Cookies.set('admin', admin);
          Cookies.set('userId', userId);
          navigate("/home");
        } else {
          console.log("Register impossible");
        }
      } catch (error) {
        console.log("erreur", error);
      }
    };

return(
    <>
        <VStack height="100vh">
        <Text fontSize='5xl' color='teal'>Enregistrez vous !</Text>
          <Center>
          <Formik
              initialValues={{ login: "", mdp: "",last_name:"",first_name:"" }}
              onSubmit={(values) => handleSubmit(values)}
            >
              {({ values,handleChange }) => (
                <Form>
                  <VStack height="100%" spacing={10} py={4}>
                  <FormControl>
                      <InputGroup>
                        <Input
                          size="lg"
                          variant="filled"
                          placeholder="Prénom"
                          name="first_name"
                          id="first_name"
                          onChange={handleChange}
                          value={values.first_name}
                          type="text"
                          boxShadow="sm"
                          width="100%"
                        />
                      </InputGroup>
                    </FormControl>
                    <FormControl>
                      <InputGroup>
                        <Input
                          size="lg"
                          variant="filled"
                          placeholder="Nom"
                          name="last_name"
                          id="last_name"
                          onChange={handleChange}
                          value={values.last_name}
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
                      leftIcon={<SiReacthookform />
                    }
                      color="green.600"
                      colorScheme="gray"
                      size="lg"
                      type="submit"
                      boxShadow="sm"
                    >
                      S'enregistrer
                    </Button>
                  </VStack>
                </Form>
              )}
            </Formik>
          </Center>
            <Text>
              Déjà un compte ? {" "}
            <ChakraLink color='teal.500' as={ReactRouterLink} to='/'>
              Connectez vous ici.
            </ChakraLink>
            </Text>
        </VStack>
    </>

);
}

export default register;