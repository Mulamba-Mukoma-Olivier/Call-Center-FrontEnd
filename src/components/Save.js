// save.js
import axios from "axios";

const API_URL = "http://192.168.1.103:8080/api/complaint";

/**
 * Vérifie et enregistre une plainte.
 * @param {Object} complaint - Données de la plainte
 * @returns {Object} { success: boolean, message: string }
 */
export default async function is_allowed(complaint) {
  try {
    // Récupération des plaintes existantes
    const { data } = await axios.get(API_URL);

    // Vérification doublon : même msisdn + même contenu
    const isDuplicate = data.some(
      (entry) =>
        entry.msisdn.trim() === complaint.msisdn.trim() &&
        entry.content.trim() === complaint.content.trim()
    );

    if (isDuplicate) {
      return { success: false, message: " Complaint already exists." };
    }

    // Sauvegarde
    const response = await axios.post(API_URL, complaint, {
      headers: { "Content-Type": "application/json" },
    });

    return {
      success: true,
      message: " Complaint submitted successfully.",
      data: response.data,
    };
  } catch (error) {
    console.error(" Error in save.js:", error.response?.data || error.message);
    return { success: false, message: "Error saving complaint." };
  }
}
