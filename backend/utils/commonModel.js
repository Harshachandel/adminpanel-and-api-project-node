// CREATE
exports.createModel = async (Model, data, message) => {
  try {
    await Model.create(data);
    return { success: true, message };
  } catch (err) {
    return { success: false, message: err.message };
  }
};

// VIEW
exports.viewModel = async (Model) => {
  try {
    const records = await Model.find();
    return {
      success: true,
      records: records.length ? records : [],
    };
  } catch (err) {
    return { success: false, message: err.message };
  }
};

// VIEW WITH POPULATE
exports.viewPopulateModel = async (Model, populateId, select) => {
  try {
    const records = await Model.find().populate(populateId, select);
    return {
      success: true,
      records: records.length ? records : [],
    };
  } catch (err) {
    return { success: false, message: err.message };
  }
};

// VIEW WITH MULTIPLE POPULATE
exports.viewMorePopulateModel = async (
  Model,
  populateId1,
  select1,
  populateId2,
  select2
) => {
  try {
    const records = await Model.find()
      .populate(populateId1, select1)
      .populate(populateId2, select2);
    return {
      success: true,
      records: records.length ? records : [],
    };
  } catch (err) {
    return { success: false, message: err.message };
  }
};

// UPDATE
exports.updateModel = async (Model, id, data, message) => {
  try {
    const record = await Model.findByIdAndUpdate(id, data, { new: true });
    return {
      success: record ? true : false,
      message: record ? message : "Record not found",
    };
  } catch (err) {
    return { success: false, message: err.message };
  }
};

// DELETE
exports.deleteModel = async (Model, id, message) => {
  try {
    const record = await Model.findByIdAndDelete(id);
    return {
      success: record ? true : false,
      message: record ? message : "Record not found",
    };
  } catch (err) {
    return { success: false, message: err.message };
  }
};
