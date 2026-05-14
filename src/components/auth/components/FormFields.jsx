import { AuthInput } from "../AuthInput";

const FormFields = ({ fields, formData, handleChange }) => {
  return (
    <>
      {fields.map((field) => (
        <AuthInput
          key={field.name}
          label={field.label}
          name={field.name}
          type={field.type || "text"}
          value={formData[field.name]}
          onChange={handleChange}
          placeholder={field.placeholder}
        />
      ))}
    </>
  );
};

export default FormFields;
