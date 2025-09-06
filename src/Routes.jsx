import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import ClientTransformationStories from './pages/client-transformation-stories';
import EnterpriseSolutionsHub from './pages/enterprise-solutions-hub';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<ClientTransformationStories />} />
        <Route path="/client-transformation-stories" element={<ClientTransformationStories />} />
        <Route path="/enterprise-solutions-hub" element={<EnterpriseSolutionsHub />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
