/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-hooks/rules-of-hooks */
import axios from "axios";
import { api_url } from "../../utils/url";
import NavBar from "../NavBar"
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
  Button,
  HStack,
  useToast,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  useDisclosure,
  VStack,
  FormControl,
  InputGroup,
  Input
} from '@chakra-ui/react'
import User from "../Interface/User"
import Cookies from 'js-cookie';
import { Formik,Form } from "formik";
import { SiReacthookform } from "react-icons/si";
import { AddIcon } from "@chakra-ui/icons";

function AdminUser() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const toast = useToast();
  const { isOpen: isUpdateModalOpen, onOpen: onUpdateModalOpen, onClose: onUpdateModalClose } = useDisclosure();
  const { isOpen: isAddModalOpen, onOpen: onAddModalOpen, onClose: onAddModalClose } = useDisclosure();
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);

  const fetchUsers = async () => {
    try {
      const userList = await getUsers();
      setUsers(userList);
      setLoading(false);
    } catch (error) {
      console.error("Erreur lors de la récupération des users:", error);
      setLoading(false);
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
        fetchUsers();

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
    email: string;}) => {

    const url = `${api_url}users/${values.id}`;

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
          description: `L'utilisateur avec l'ID ${values.id} a été modifié avec succès.`,
          status: 'success',
          duration: 4000,
          isClosable: true,
        });
        fetchUsers();

      } else {
        console.error(`Échec de la modification de l'utilisateur avec l'ID ${values.id}.`);
      }

    } catch (error) {
      console.error("Erreur lors de la modification de l'utilisateur :", error);
    }
  }

  const getUsers = async () => {
    const url = `${api_url}users`;
    const token = Cookies.get('token');


    try {
      const response = await axios.get<User[]>(url,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
      if (response.status === 200) {
        console.log(response.data);
        return response.data;
      } else {
        throw new Error('Erreur get users');
      }
    } catch (error) {
      console.error('Erreur :', error);
      throw error;
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSubmitUpdate = (values: { 
    id: number; 
    first_name: string;
    last_name: string;
    email: string;}) => {
    modifUser(values);
    onUpdateModalClose();
    setSelectedUserId(null);
  };

  const openAddModal = () => {
    onAddModalOpen();
  };

  const handleSubmitAdd = async (values: { 
    first_name: string;
    last_name: string;
    email: string;
    password: string;}) => {
    const url = `${api_url}users`;

    try {
      const token = Cookies.get('token');

      const response = await axios.post(url, {
        id:null,
        first_name: values.first_name,
        last_name: values.last_name,
        email:values.email,
        password:values.password,
        avatar:"default",
        api_token: null
        
      }, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.status === 200) {
        console.log('User ajouté avec succès.');
        toast({
          title: 'Utilisateur ajouté',
          description: 'L\'utilisateur a été ajouté avec succès.',
          status: 'success',
          duration: 4000,
          isClosable: true,
        });
        fetchUsers();
        onAddModalClose();
      } else {
        console.error('Échec de l\'ajout de l\'utilisateur.');
      }

    } catch (error) {
      console.error('Erreur lors de l\'ajout de l\'utilisateur :', error);
    }
  };

  return (
    <>
      <NavBar />
      {loading ? (
        <Box position='relative' h='100px'>
          <AbsoluteCenter p='4' axis='both'>
            <CircularProgress isIndeterminate color="gray.300" />
          </AbsoluteCenter>
        </Box>
      ) : (
        <TableContainer>
          <Table variant="striped" colorScheme="gray">
            <TableCaption>Liste des utilisateurs</TableCaption>
            <Thead>
              <Tr>
                <Th>Nom</Th>
                <Th>Prénom</Th>
                <Th>
                  <Box mb={4} textAlign="right">
                  <Button 
                  colorScheme="teal" 
                  size='sm'
                  rightIcon={<AddIcon/>}
                  variant={"outline"}
                  onClick={openAddModal}>
                    Ajouter un utilisateur
                  </Button>
                  </Box>
                </Th>
              </Tr>
            </Thead>
            <Tbody>
              {users.map((user) => (
                <Tr key={user.id}>
                  <Td>
                      {user.first_name}
                  </Td>
                  <Td>
                    {user.last_name}
                    </Td>
                  <Td>
                    <HStack gap={4}>
                      <Button variant={"outline"} size={"sm"} colorScheme={"red"} onClick={() => deleteUser(user.id)}>
                        Supprimer
                      </Button>
                      <Button variant={"outline"} size={"sm"} colorScheme={"blue"} onClick={() => { onUpdateModalOpen(); setSelectedUserId(user.id); }}>
                        Modifier
                      </Button>
                    </HStack>
                  </Td>
                  {/* Modal de modification */}
                  <Modal isOpen={isUpdateModalOpen && selectedUserId === user.id} onClose={() => { onUpdateModalClose(); setSelectedUserId(null); }}>
                    <ModalOverlay />
                    <ModalContent>
                      <ModalHeader>Modifier l'utilisateur</ModalHeader>
                      <ModalCloseButton />
                      <ModalBody>
                        <Formik
                          initialValues={{
                            id: user.id,
                            first_name: user.first_name,
                            last_name: user.last_name,
                            email: user.email
                          }}
                          onSubmit={(values) => handleSubmitUpdate(values)}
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
                </Tr>
              ))}
            </Tbody>
          </Table>
        </TableContainer>
      )}
      {/* Modal d'ajout d'un utilisateur */}
      <Modal isOpen={isAddModalOpen} onClose={onAddModalClose}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Ajouter un utilisateur</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <Formik
              initialValues={{ first_name: '', last_name: '', email: "" ,password:""}}
              onSubmit={(values) => handleSubmitAdd(values)}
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
                    <FormControl>
                      <InputGroup>
                        <Input
                          size="lg"
                          variant="filled"
                          placeholder="Mot de passe"
                          name="password"
                          onChange={handleChange}
                          value={values.password}
                          type="text"
                          boxShadow="sm"
                          width="100%"
                        />
                      </InputGroup>
                    </FormControl>
                    <Button
                      leftIcon={<SiReacthookform />}
                      color="teal.600"
                      colorScheme="gray"
                      size="lg"
                      type="submit"
                      boxShadow="sm"
                    >
                      Ajouter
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

export default AdminUser;
