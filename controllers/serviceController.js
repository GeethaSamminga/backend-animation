// controllers/serviceController.js
const Service = require("../models/service");

// Get all services
const getAllServices = async (req, res) => {
  try {
    // Fetch all services from the database
    const services = await Service.find();

    // Send the list of services back to the client
    res.status(200).json(services);
  } catch (err) {
    // If an error occurs, return an error message
    res.status(500).json({ message: "Failed to fetch services", error: err });
  }
};

// Get a service by its ID
const getServiceById = async (req, res) => {
  const { id } = req.params; // Get the ID from the request params

  try {
    // Find the service by ID in the database
    const service = await Service.findById(id);

    // If service doesn't exist, send an error response
    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }
    //  if (!updatedService) {
    //   const error = new Error("Service not found");
    //   error.statusCode = 404;
    //   throw error;
    // } if we use error handling globally....

    // Send the service details back to the client
    res.status(200).json(service);
  } catch (err) {
    // If an error occurs, return an error message
    res
      .status(500)
      .json({ message: "Failed to fetch the service", error: err });
  }
};

// Create a new service (admin or authorized users)
const createService = async (req, res) => {
  const { name, description, price, category, image } = req.body;
  console.log(name, description, price, category, image);

  try {
    // Create a new service instance
    const newService = new Service({
      name,
      description,
      price,
      category,
      image,
    });

    // Save the new service to the database
    await newService.save();

    // Return a success message with the new service data
    res
      .status(201)
      .json({ message: "Service created successfully", newService });
  } catch (err) {
    // If an error occurs, return an error message
    res.status(500).json({ message: "Failed to create service", error: err });
  }
};

// Edit an existing service
const editService = async (req, res) => {
  const { id } = req.params; // Get the service ID from the request params
  const { name, description, price, category, image } = req.body; // Get updated details from the body

  try {
    // Find the service by ID and update it
    const updatedService = await Service.findByIdAndUpdate(
      id,
      { name, description, price, category, image },
      { new: true } // Returns the updated service
    );

    // If service doesn't exist, send an error response
    if (!updatedService) {
      return res.status(404).json({ message: "Service not found" });
    }

    // Return the updated service data
    res
      .status(200)
      .json({ message: "Service updated successfully", updatedService });
  } catch (err) {
    // If an error occurs, return an error message
    res.status(500).json({ message: "Failed to update service", error: err });
  }
};

// Delete a service
const deleteService = async (req, res) => {
  const { id } = req.params; // Get the service ID from the request params

  try {
    // Find the service by ID and delete it
    const deletedService = await Service.findByIdAndDelete(id);

    // If service doesn't exist, send an error response
    if (!deletedService) {
      return res.status(404).json({ message: "Service not found" });
    }

    // Return a success message
    res
      .status(200)
      .json({ message: "Service deleted successfully", deletedService });
  } catch (err) {
    // If an error occurs, return an error message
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
