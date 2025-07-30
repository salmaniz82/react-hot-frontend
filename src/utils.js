const API_URL = function () {
  return import.meta.env.API_DEV_URL;
};

function extractFormFields(formData, fields) {
  return fields.reduce((acc, field) => {
    acc[field] = formData.get(field);
    return acc;
  }, {});
}

export { API_URL, extractFormFields };
