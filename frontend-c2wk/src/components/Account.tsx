/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-hooks/rules-of-hooks */
import { useEffect, useState } from "react";
import User from "./Interface/User";
import NavBar from "./NavBar";
import Cookies from 'js-cookie';
import { api_url } from "../utils/url";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  Avatar,
  Box,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Center,
  Flex,
  Heading,
  Text,
  Button,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  VStack,
  FormControl,
  InputGroup,
  Input,
  useToast
} from '@chakra-ui/react';
import { Formik, Form } from "formik";
import { SiReacthookform } from "react-icons/si";

function account() {
  const toast = useToast();

  const [user, setUser] = useState<User>();
  const [isModalOpen, setModalOpen] = useState(false);
  const navigate = useNavigate();
  const openModal = () => setModalOpen(true);
  const closeModal = () => setModalOpen(false);

  const userId = parseInt(Cookies.get("userId") || "0", 10);

  const getUser = async () => {
    const url = `${api_url}users/${userId}`;
    const token = Cookies.get('token');
    try {
      const response = await axios.get<User>(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (response.status === 200) {
        console.log(response.data);
        setUser(response.data);
      } else {
        throw new Error('Erreur get user');
      }
    } catch (error) {
      console.error('Erreur :', error);
      throw error;
    }
  };

  const deleteUser = async (userId: number) => {
    const url = `${api_url}users/${userId}`;

    try {
      const token = Cookies.get('token');

      const response = await axios.delete(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.status === 200) {
        console.log(`user avec l'ID ${userId} supprimé avec succès.`);
        toast({
          title: 'Utilisateur supprimé',
          description: `L'utilisateur avec l'ID ${userId} a été supprimé avec succès.`,
          status: 'success',
          duration: 4000,
          isClosable: true,
        });
        Cookies.remove('token');
        Cookies.remove('userId');
        Cookies.remove('admin');
        navigate("/login");
      } else {
        console.error(`Échec de la suppression de l'utilisateur avec l'ID ${userId}.`);
      }

    } catch (error) {
      console.error("Erreur lors de la suppression de l'utilisateur :", error);
    }
  }

  const modifUser = async (values: {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
  }) => {

    const url = `${api_url}users/${userId}`;

    try {
      const token = Cookies.get('token');

      const response = await axios.put(url, {
        id: values.id,
        first_name: values.first_name,
        last_name: values.last_name,
        email: values.email
      }, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.status === 200) {
        console.log(`Utilisateur avec l'ID ${values.id} modifié avec succès.`);
        toast({
          title: 'Utilisateur modifié',
          description: `Vous avez modifié vos infos avec succès.`,
          status: 'success',
          duration: 4000,
          isClosable: true,
        });
        getUser();
        closeModal();

      } else {
        console.error(`Échec de la modification de l'utilisateur avec l'ID ${values.id}.`);
      }

    } catch (error) {
      console.error("Erreur lors de la modification de l'utilisateur :", error);
    }
  }

  useEffect(() => {
    getUser();
  }, []);

  return (
    <>
      <NavBar />
      <Center>
        <Card w={"lg"} marginTop={12}>
          <CardHeader>
            <Flex gap='4'>
              <Flex flex='1' gap='4' alignItems='center' flexWrap='wrap'>
                <Avatar name={user?.first_name} src={user?.avatar} />

                <Box>
                  <Heading size='sm'>{user?.last_name}</Heading>
                  <Text>{user?.first_name}</Text>
                </Box>
              </Flex>

            </Flex>
          </CardHeader>
          <CardBody>
            <Text>
              {user?.email}
            </Text>
          </CardBody>

          <CardFooter
            justify='space-between'
            flexWrap='wrap'
            gap={5}>
            <Button flex='1' variant='outline' colorScheme="blue" onClick={openModal}>
              Modifier
            </Button>

            <Button flex='1' variant='outline' colorScheme="red" onClick={() => { deleteUser(userId) }}>
              Supprimer
            </Button>
          </CardFooter>
        </Card>
      </Center>
      {/* Modal de modification */}
      <Modal isOpen={isModalOpen} onClose={closeModal}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Modifier l'utilisateur</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <Formik
              initialValues={{
                id: userId,
                first_name: user?.first_name || "",
                last_name: user?.last_name || "",
                email: user?.email || ""
              }}
              onSubmit={(values) => modifUser(values)}
            >
              {({ values, handleChange }) => (
                <Form>
                  <VStack height="100%" spacing={10} py={4}>
                    <FormControl>
                      <InputGroup>
                        <Input
                          size="lg"
                          variant="filled"
                          placeholder="Nom"
                          name="last_name"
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
                        <Input
                          size="lg"
                          variant="filled"
                          placeholder="Prénom"
                          name="first_name"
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
                          placeholder="Email"
                          name="email"
                          onChange={handleChange}
                          value={values.email}
                          type="text"
                          boxShadow="sm"
                          width="100%"
                        />
                      </InputGroup>
                    </FormControl>
                    <Button
                      leftIcon={<SiReacthookform />}
                      color="green.600"
                      colorScheme="gray"
                      size="lg"
                      type="submit"
                      boxShadow="sm"
                    >
                      Modifier
                    </Button>
                  </VStack>
                </Form>
              )}
            </Formik>
          </ModalBody>
        </ModalContent>
      </Modal>
    </>
  )
}
export default account;
