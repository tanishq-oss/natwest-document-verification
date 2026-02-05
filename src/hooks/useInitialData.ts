import { useEffect } from "react";
import { useDocumentStore } from "../store/documentStore";
import { api } from "../services/api";

export const useInitialData = () => {
  const {
    setUser,
    setDocumentTypes,
    setProcessingStageTemplates,
    setIsLoading,
  } = useDocumentStore();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const data = await api.fetchInitialData();
        setUser(data.user);
        setDocumentTypes(data.documentTypes);
        setProcessingStageTemplates(data.processingStageTemplates);
      } catch (error) {
        console.error("Failed to fetch initial data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);
};
