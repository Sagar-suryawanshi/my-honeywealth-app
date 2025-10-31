import React from "react";
import DynamicForm from "./DynamicForm";
import { salariedQuestions } from "../Questions/salariedQuestions";

const SalariedForm = () => {
  const groupedQuestions = salariedQuestions.reduce((acc, q) => {
    if (!acc[q.section]) acc[q.section] = [];
    acc[q.section].push(q);
    return acc;
  }, {});
console.log("Grouped Questions:", groupedQuestions);

  return (
    <DynamicForm
      title="Salaried (Job) Person Form"
      questions={groupedQuestions}
      type="salaried"
    />
  );
};

export default SalariedForm;
