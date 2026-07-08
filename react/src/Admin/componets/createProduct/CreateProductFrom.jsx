import { useState } from "react";
import { Typography } from "@mui/material";
import {
  Grid,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";

import { Fragment } from "react";
import "./CreateProductForm.css";
import { useDispatch } from "react-redux";
import { createProduct } from "../../../Redux/Customers/Product/Action";
import { navigation } from "../../../config/navigationMenu";


const initialSizes = [
  { name: "S", quantity: 0 },
  { name: "M", quantity: 0 },
  { name: "L", quantity: 0 },
];

const CreateProductForm = () => {
  
  const [productData, setProductData] = useState({
    imageUrl: "",
    brand: "",
    title: "",
    color: "",
    discountedPrice: "",
    price: "",
    discountPersent: "",
    size: initialSizes,
    quantity: "",
    topLavelCategory: "",
    secondLavelCategory: "",
    thirdLavelCategory: "",
    description: "",
  });
const dispatch=useDispatch();
const jwt=localStorage.getItem("jwt")

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "topLavelCategory") {
      setProductData((prev) => ({
        ...prev,
        topLavelCategory: value,
        secondLavelCategory: "",
        thirdLavelCategory: "",
      }));
    } else if (name === "secondLavelCategory") {
      setProductData((prev) => ({
        ...prev,
        secondLavelCategory: value,
        thirdLavelCategory: "",
      }));
    } else {
      setProductData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const selectedCategory = navigation.categories.find(
    (cat) => cat.id === productData.topLavelCategory
  );
  const sections = selectedCategory?.sections || [];

  const selectedSection = sections.find(
    (sec) => sec.id === productData.secondLavelCategory
  );
  const sectionItems = selectedSection?.items || [];

  const handleSizeChange = (e, index) => {
    let { name, value } = e.target;
    name==="size_quantity"?name="quantity":name=e.target.name;

    const sizes = [...productData.size];
    sizes[index][name] = value;
    setProductData((prevState) => ({
      ...prevState,
      size: sizes,
    }));
  };




  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(createProduct({data:productData,jwt}))
    console.log(productData);
  };


  return (
    <Fragment className="createProductContainer ">
      <Typography
        variant="h3"
        sx={{ textAlign: "center" }}
        className="py-10 text-center "
      >
        Add New Product
      </Typography>
      <form
        onSubmit={handleSubmit}
        className="createProductContainer min-h-screen"
      >
         <Grid container spacing={2}>
      
      <Grid size={{ xs: 12 }}>
        <TextField
          fullWidth
          label="Image URL"
          name="imageUrl"
          value={productData.imageUrl}
          onChange={handleChange}
        />
      </Grid>

      <Grid size={{ xs: 12, sm: 6 }}>
        <TextField
          fullWidth
          label="Brand"
          name="brand"
          value={productData.brand}
          onChange={handleChange}
        />
      </Grid>

      <Grid size={{ xs: 12, sm: 6 }}>
        <TextField
          fullWidth
          label="Title"
          name="title"
          value={productData.title}
          onChange={handleChange}
        />
      </Grid>

      <Grid size={{ xs: 12, sm: 6 }}>
        <TextField
          fullWidth
          label="Color"
          name="color"
          value={productData.color}
          onChange={handleChange}
        />
      </Grid>

      <Grid size={{ xs: 12, sm: 6 }}>
        <TextField
          fullWidth
          label="Quantity"
          name="quantity"
          value={productData.quantity}
          onChange={handleChange}
          type="number"
        />
      </Grid>

      <Grid size={{ xs: 12, sm: 4 }}>
        <TextField
          fullWidth
          label="Price"
          name="price"
          value={productData.price}
          onChange={handleChange}
          type="number"
        />
      </Grid>

      <Grid size={{ xs: 12, sm: 4 }}>
        <TextField
          fullWidth
          label="Discounted Price"
          name="discountedPrice"
          value={productData.discountedPrice}
          onChange={handleChange}
          type="number"
        />
      </Grid>

      <Grid size={{ xs: 12, sm: 4 }}>
        <TextField
          fullWidth
          label="Discount Percentage"
          name="discountPersent"
          value={productData.discountPersent}
          onChange={handleChange}
          type="number"
        />
      </Grid>

      {/* Categories */}

      <Grid size={{ xs: 6, sm: 4 }}>
        <FormControl fullWidth>
          <InputLabel>Top Level Category</InputLabel>
          <Select
            name="topLavelCategory"
            value={productData.topLavelCategory}
            onChange={handleChange}
            label="Top Level Category"
          >
            {navigation.categories.map((cat) => (
              <MenuItem key={cat.id} value={cat.id}>
                {cat.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>

      <Grid size={{ xs: 6, sm: 4 }}>
        <FormControl fullWidth disabled={!productData.topLavelCategory}>
          <InputLabel>Second Level Category</InputLabel>
          <Select
            name="secondLavelCategory"
            value={productData.secondLavelCategory}
            onChange={handleChange}
            label="Second Level Category"
          >
            {sections.map((sec) => (
              <MenuItem key={sec.id} value={sec.id}>
                {sec.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>

      <Grid size={{ xs: 6, sm: 4 }}>
        <FormControl fullWidth disabled={!productData.secondLavelCategory}>
          <InputLabel>Third Level Category</InputLabel>
          <Select
            name="thirdLavelCategory"
            value={productData.thirdLavelCategory}
            onChange={handleChange}
            label="Third Level Category"
          >
            {sectionItems.map((item) => (
              <MenuItem key={item.id} value={item.id}>
                {item.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>

      {/* Description */}

      <Grid size={{ xs: 12 }}>
        <TextField
          fullWidth
          label="Description"
          multiline
          rows={3}
          name="description"
          onChange={handleChange}
          value={productData.description}
        />
      </Grid>

      {/* Sizes */}

      {productData.size.map((size, index) => (
        <Grid size={12} key={index} container spacing={2}>
          
          <Grid size={{ xs: 12,sm:6 }}>
            <TextField
              label="Size Name"
              name="name"
              value={size.name}
              onChange={(e) => handleSizeChange(e, index)}
              fullWidth
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              label="Quantity"
              name="size_quantity"
              type="number"
              onChange={(e) => handleSizeChange(e, index)}
              fullWidth
            />
          </Grid>

        </Grid>
      ))}

      {/* Submit */}

      <Grid size={{ xs: 12 }}>
        <Button
          variant="contained"
          sx={{ p: 0.7 }}
          color="primary"
          size="large"
          type="submit"
        >
          Add New Product
        </Button>
      </Grid>

    </Grid>
      </form>
    </Fragment>
  );
};

export default CreateProductForm;
