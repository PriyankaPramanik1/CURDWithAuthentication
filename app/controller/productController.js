const Product=require('../model/product')
const statusCode = require('../helper/statusCode');

class ProductController{
    // create Product
async createProduct(req, res) {
        console.log(req.body);

        try {
            const { name,size,price,color} = req.body;


            const newDataCreate = new Product({ name,size,price,color })

            const allData = await newDataCreate.save()

            return res.status(statusCode.CREATED).json({
                success: true,
                message: "product created successful",
                data: allData
            })
        } catch (error) {
            return res.status(statusCode.INTERNAL_SERVER_ERROR).json({
                message: error.message
            })
        }
    }

    async getAllProducts (req, res) {
    try {
      const products = await ProductModel.find ({});
      if (!products || products.length === 0) {
        return res
          .status (statusCode.NOT_FOUND)
          .json ({message: 'No Products Found'});
      }
      res.status (statusCode.OK).json ({
        message: 'Products get Successfully',
        success: true,
        length: products.length,
        data: products,
      });
    } catch (error) {
      res
        .status (statusCode.SERVER_ERROR)
        .json ({error: 'Internal Server Error'});
    }
  }
  async getSingleProduct (req, res) {
    try {
      const {id} = req.params;
      const product = await ProductModel.findById (id);
      if (!product) {
        return res
          .status (statusCode.NOT_FOUND)
          .json ({message: 'Product Not Found'});
      }
      res.status (statusCode.OK).json ({
        message: 'Product get Successfully',
        success: true,
        data: product,
      });
    } catch (error) {
      res
        .status (statusCode.SERVER_ERROR)
        .json ({error: 'Internal Server Error'});
    }
  }
  async updateProduct (req, res) {
    try {
      const {id} = req.params;
      const {name,size, price,color} = req.body;

      const product = await ProductModel.findById (id);

      if (!product) {
        return res
          .status (statusCode.NOT_FOUND)
          .json ({message: 'Product Not Found'});
      }

      const updatedProduct = {
        name: name || product.name,
        size: size || product.size,
        price: price || product.price,
        color: color || color.color,
      };
      await ProductModel.findByIdAndUpdate (id, updatedProduct, {new: true});

      res.status (statusCode.OK).json ({
        message: 'Product Updated Successfully',
      });
    } catch (error) {
      res
        .status (statusCode.SERVER_ERROR)
        .json ({error: 'Internal Server Error'});
    }
  }
  async deleteProduct (req, res) {
    try {
      const {id} = req.params;
      const product = await ProductModel.findById (id);
      if (!product) {
        return res
          .status (statusCode.NOT_FOUND)
          .json ({message: 'Product Not Found'});
      }
       await ProductModel.findByIdAndDelete (id);
      res.status (statusCode.OK).json ({
        message: 'Product Deleted Successfully',
      });
    } catch (error) {
      res
        .status (statusCode.SERVER_ERROR)
        .json ({error: 'Internal Server Error'});
    }
  }

}


module.exports = new ProductController()
