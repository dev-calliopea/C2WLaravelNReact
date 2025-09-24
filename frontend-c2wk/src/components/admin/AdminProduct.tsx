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
import Product from "../Interface/product"
import { Link as ReactRouterLink } from 'react-router-dom'
import { Link as ChakraLink } from '@chakra-ui/react'
import Cookies from 'js-cookie';
import { Formik,Form } from "formik";
import { SiReacthookform } from "react-icons/si";
import { AddIcon } from "@chakra-ui/icons";

function AdminProduct() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const toast = useToast();
  const { isOpen: isUpdateModalOpen, onOpen: onUpdateModalOpen, onClose: onUpdateModalClose } = useDisclosure();
  const { isOpen: isAddModalOpen, onOpen: onAddModalOpen, onClose: onAddModalClose } = useDisclosure();
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null);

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

  const deleteProduct = async (productId: number) => {
    const url = `${api_url}products/${productId}`;

    try {
      const token = Cookies.get('token');

      const response = await axios.delete(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.status === 200) {
        console.log(`Produit avec l'ID ${productId} supprimé avec succès.`);
        toast({
          title: 'Produit supprimé',
          description: `Le produit avec l'ID ${productId} a été supprimé avec succès.`,
          status: 'success',
          duration: 4000,
          isClosable: true,
        });
        fetchProducts();

      } else {
        console.error(`Échec de la suppression du produit avec l'ID ${productId}.`);
      }

    } catch (error) {
      console.error("Erreur lors de la suppression du produit :", error);
    }
  }

  const modifProduct = async (values: { id: number; name: string; description: string; price: number; }) => {
    const url = `${api_url}products/${values.id}`;

    try {
      const token = Cookies.get('token');

      const response = await axios.put(url, {
        id: values.id,
        name: values.name,
        description: values.description,
        price: values.price,
      }, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.status === 200) {
        console.log(`Produit avec l'ID ${values.id} modifié avec succès.`);
        toast({
          title: 'Produit modifié',
          description: `Le produit avec l'ID ${values.id} a été modifié avec succès.`,
          status: 'success',
          duration: 4000,
          isClosable: true,
        });
        fetchProducts();

      } else {
        console.error(`Échec de la modification du produit avec l'ID ${values.id}.`);
      }

    } catch (error) {
      console.error("Erreur lors de la modification du produit :", error);
    }
  }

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
    fetchProducts();
  }, []);

  const handleSubmitUpdate = (values: { id: number; name: string; description: string; price: number; }) => {
    modifProduct(values);
    onUpdateModalClose();
    setSelectedProductId(null);
  };

  const openAddModal = () => {
    onAddModalOpen();
  };

  const handleSubmitAdd = async (values: { name: string; description: string; price: number }) => {
    const url = `${api_url}products`;

    try {
      const token = Cookies.get('token');

      const response = await axios.post(url, {
        id:null,
        name: values.name,
        description: values.description,
        photo: "default",
        price: values.price,
      }, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.status === 200) {
        console.log('Produit ajouté avec succès.');
        toast({
          title: 'Produit ajouté',
          description: 'Le produit a été ajouté avec succès.',
          status: 'success',
          duration: 4000,
          isClosable: true,
        });
        fetchProducts();
        onAddModalClose();
      } else {
        console.error('Échec de l\'ajout du produit.');
      }

    } catch (error) {
      console.error('Erreur lors de l\'ajout du produit :', error);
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
            <TableCaption>Liste des produits</TableCaption>
            <Thead>
              <Tr>
                <Th>Nom du produit</Th>
                <Th>Prix</Th>
                <Th>
                  <Box mb={4} textAlign="right">
                  <Button 
                  colorScheme="teal" 
                  size='sm'
                  rightIcon={<AddIcon/>}
                  variant={"outline"}
                  onClick={openAddModal}>
                    Ajouter un produit
                  </Button>
                  </Box>
                </Th>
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
                  <Td>
                    <HStack gap={4}>
                      <Button variant={"outline"} size={"sm"} colorScheme={"red"} onClick={() => deleteProduct(product.id)}>
                        Supprimer
                      </Button>
                      <Button variant={"outline"} size={"sm"} colorScheme={"blue"} onClick={() => { onUpdateModalOpen(); setSelectedProductId(product.id); }}>
                        Modifier
                      </Button>
                    </HStack>
                  </Td>
                  {/* Modal de modification */}
                  <Modal isOpen={isUpdateModalOpen && selectedProductId === product.id} onClose={() => { onUpdateModalClose(); setSelectedProductId(null); }}>
                    <ModalOverlay />
                    <ModalContent>
                      <ModalHeader>Modifier le produit</ModalHeader>
                      <ModalCloseButton />
                      <ModalBody>
                        <Formik
                          initialValues={{
                            id: product.id,
                            name: product.name,
                            description: product.description,
                            price: product.price,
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
                                      placeholder="Nom du produit"
                                      name="name"
                                      onChange={handleChange}
                                      value={values.name}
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
                                      placeholder="Description"
                                      name="description"
                                      onChange={handleChange}
                                      value={values.description}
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
                                      placeholder="Prix"
                                      name="price"
                                      onChange={handleChange}
                                      value={values.price}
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
      {/* Modal d'ajout d'un produit */}
      <Modal isOpen={isAddModalOpen} onClose={onAddModalClose}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Ajouter un produit</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <Formik
              initialValues={{ name: '', description: '', price: 0 }}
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
                          placeholder="Nom du produit"
                          name="name"
                          onChange={handleChange}
                          value={values.name}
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
                          placeholder="Description"
                          name="description"
                          onChange={handleChange}
                          value={values.description}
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
                          placeholder="Prix"
                          name="price"
                          onChange={handleChange}
                          value={values.price}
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

export default AdminProduct;
