package com.weeklyreport.weeklyreport.service;

import com.weeklyreport.weeklyreport.entity.WeeklyReport;
import com.weeklyreport.weeklyreport.repository.WeeklyReportRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class AiChatService {

    private final WeeklyReportRepository reportRepository;
    private final RestTemplate restTemplate = new RestTemplate(); // Standard Spring HTTP utility

    @Value("${openai.api.key}")
    private String apiKey;

    public String generateResponse(String question) {
        // 1. Compile your Database context
        List<WeeklyReport> reports = reportRepository.findAll();
        StringBuilder context = new StringBuilder();
        context.append("You are Tara, an efficient team management assistant. ")
                .append("Answer the manager's questions clearly using this team data:\n\n");

        for (WeeklyReport report : reports) {
            context.append("Member: ").append(report.getUser().getFullName())
                    .append(" Project: ").append(report.getProject().getName())
                    .append(" Completed: ").append(report.getTasksCompleted())
                    .append(" Blockers: ").append(report.getBlockers())
                    .append("\n");
        }

        // 2. Prepare HTTP headers with your custom API key properties
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.set("Authorization", "Bearer " + apiKey);

        // 3. Build standard OpenAI JSON payload payload structures
        Map<String, Object> requestBody = new HashMap<>();
        requestBody.put("model", "gpt-4o-mini"); // Reliable, fast, and cost-effective

        List<Map<String, String>> messages = new ArrayList<>();

        // System Prompt containing data context
        Map<String, String> systemMessage = new HashMap<>();
        systemMessage.put("role", "system");
        systemMessage.put("content", context.toString());
        messages.add(systemMessage);

        // User Question Prompt
        Map<String, String> userMessage = new HashMap<>();
        userMessage.put("role", "user");
        userMessage.put("content", question);
        messages.add(userMessage);

        requestBody.put("messages", messages);

        // 4. Fire the Request
        try {
            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);
            ResponseEntity<Map> response = restTemplate.postForEntity(
                    "https://api.openai.com/v1/chat/completions",
                    entity,
                    Map.class
            );

            // 5. Safely parse the text reply out of the nested OpenAI response map
            if (response.getBody() != null && response.getBody().containsKey("choices")) {
                List choices = (List) response.getBody().get("choices");
                if (!choices.isEmpty()) {
                    Map firstChoice = (Map) choices.get(0);
                    Map messageObj = (Map) firstChoice.get("message");
                    return (String) messageObj.get("content");
                }
            }
            return "Tara couldn't find a response inside the response payload structural matrix.";

        } catch (Exception e) {
            return "Connection error: Failed to communicate with OpenAI. Details: " + e.getMessage();
        }
    }
}