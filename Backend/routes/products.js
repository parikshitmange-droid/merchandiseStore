import { Router } from 'express';
import { Product } from '../models/Product.js';
import { adminAuth } from '../middleware/adminAuth.js';
import { notifyStudentsOfNewProduct } from '../mailer.js';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const products = await Product.find({}).sort({ createdAt: -1 }).lean();
    const list = products.map((p) => ({
      ...p,
      id: p._id.toString(),
      _id: undefined,
    }));
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', adminAuth, async (req, res) => {
  try {
    const { name, price, image, category, subcategory, fabric, colors, sizes, description } = req.body;
    if (!name || price == null || !image || !category || !subcategory || !fabric) {
      return res.status(400).json({
        error: 'Missing required fields: name, price, image, category, subcategory, fabric',
      });
    }
    const product = await Product.create({
      name,
      price: Number(price),
      image,
      category,
      subcategory,
      fabric,
      colors: Array.isArray(colors) ? colors : [],
      sizes: Array.isArray(sizes) ? sizes : [],
      description: description || '',
    });
    const productObj = product.toJSON();
    productObj.id = product._id.toString();

    const notify = await notifyStudentsOfNewProduct(productObj);
    res.status(201).json({
      product: productObj,
      notification: { sent: notify.sent, failed: notify.failed },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
