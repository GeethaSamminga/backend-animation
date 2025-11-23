const Service = require("../models/service");

const getAllServices = async (req, res) => {
  try {
    const services = await Service.find();
    res.status(200).json(services);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch services", error: err });
  }
};


const getServiceById = async (req, res) => {
  const { id } = req.params; 

  try {
    const service = await Service.findById(id);
    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }
    res.status(200).json(service);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to fetch the service", error: err });
  }
};


const createService = async (req, res) => {
  const { name, description, price, category, image } = req.body;
  console.log(name, description, price, category, image);

  try {
    const newService = new Service({
      name,
      description,
      price,
      category,
      image,
    });

  
    await newService.save();

    res
      .status(201)
      .json({ message: "Service created successfully", newService });
  } catch (err) {
    res.status(500).json({ message: "Failed to create service", error: err });
  }
};


const editService = async (req, res) => {
  const { id } = req.params; 
  const { name, description, price, category, image } = req.body;

  try {
    const updatedService = await Service.findByIdAndUpdate(
      id,
      { name, description, price, category, image },
      { new: true } 
    );

    if (!updatedService) {
      return res.status(404).json({ message: "Service not found" });
    }

    res.status(200).json({ message: "Service updated successfully", updatedService });
  } catch (err) {
    res.status(500).json({ message: "Failed to update service", error: err });
  }
};


const deleteService = async (req, res) => {
  const { id } = req.params;

  try {
    const deletedService = await Service.findByIdAndDelete(id);

    if (!deletedService) {
      return res.status(404).json({ message: "Service not found" });
    }

    res.status(200).json({ message: "Service deleted successfully", deletedService });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete service", error: err });
  }
};

module.exports = {
  getAllServices,
  getServiceById,
  createService,
  editService,
  deleteService,
};
