package com.weeklyreport.weeklyreport.controller;



import com.weeklyreport.weeklyreport.dto.request.ChatRequest;
import com.weeklyreport.weeklyreport.dto.response.ChatResponse;
import com.weeklyreport.weeklyreport.service.AiChatService;


import lombok.RequiredArgsConstructor;


import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;



@RestController
@RequestMapping("/api/manager/chat")
@RequiredArgsConstructor
public class AiChatController {



    private final AiChatService aiChatService;





    @PostMapping
    public ResponseEntity<ChatResponse> chat(

            @RequestBody ChatRequest request

    ){


        return ResponseEntity.ok(

                ChatResponse.builder()

                        .reply(
                                aiChatService.generateResponse(
                                        request.getMessage()
                                )
                        )

                        .build()

        );


    }



}