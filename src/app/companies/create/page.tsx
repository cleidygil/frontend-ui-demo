"use client";

import React, { useState } from "react";
import CompanyRegisterForm from "@/app/companies/components/CompanyRegisterForm";
import CompanySearchForm from "@/app/companies/components/CompanySearchForm";
import ServicesSelectionForm from "@/app/companies/components/ServicesSelectionForm";
import StepProgressBar from "@/app/companies/components/StepProgressBar";

const CreateCompanyPage = () => {
  const [currentStep, setCurrentStep] = useState(1);

  const [companyData, setCompanyData] = useState({
    rifType: "V",
    rifValue: "",
    newCompanyId: null,
  });

  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(
    null,
  );
  const [selectedBranchId, setSelectedBranchId] = useState<string | null>(null);
  const [selectedBankId, setSelectedBankId] = useState<string | null>(null);

  const handleGoToRegister = (rifType: string, rifValue: string) => {
    setCompanyData((prev) => ({ ...prev, rifType, rifValue }));
    setCurrentStep(2);
  };

  const handleRegistrationSuccess = (
    companyId: string,
    branchId: string,
    bankId: string | null,
  ) => {
    setSelectedCompanyId(companyId);
    setSelectedBranchId(branchId);
    setSelectedBankId(bankId);

    setCurrentStep(3);
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const labels = ["Buscar Compañía", "Registrar Datos", "Asignar Servicios"];

  return (
    <div className="w-full">
      <div className="mb-6">
        <p className="text-gray-600 mt-2">
          Sigue los pasos para crear una nueva compañía y asignarle servicios.
        </p>
      </div>
      <div className="mb-8 flex justify-center">
      <StepProgressBar current={currentStep} labels={labels} />
      </div>

      {currentStep === 1 && <CompanySearchForm onNext={handleGoToRegister} />}

      {currentStep === 2 && (
        <CompanyRegisterForm
          initialRifType={companyData.rifType}
          initialRifValue={companyData.rifValue}
          onSuccess={handleRegistrationSuccess}
          onCancel={handleBack}
        />
      )}

      {currentStep === 3 && selectedCompanyId && selectedBranchId && (
        <ServicesSelectionForm
          branchId={selectedBranchId}
          bankId={selectedBankId}
        />
      )}
    </div>
  );
};

export default CreateCompanyPage;
