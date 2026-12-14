'use client';
import { redirect } from 'next/navigation';

const CompaniesPage = () => {
  // Redirect to the list page, which is the actual main view for this section.
  redirect('/companies/list');

  // This part will not be rendered because the redirect happens on the server.
  return null;
};

export default CompaniesPage;

