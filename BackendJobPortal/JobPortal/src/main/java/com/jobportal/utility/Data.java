package com.jobportal.utility;

import org.springframework.web.util.HtmlUtils;

public class Data {

    public static String getMessageBody(String otp, String name){
        String safeName = name != null ? HtmlUtils.htmlEscape(name) : "User";
        String safeOtp = otp != null ? HtmlUtils.htmlEscape(otp) : "";

        return
                  "<!DOCTYPE html>\n" +
                "<html lang=\"en\">\n" +
                "<head>\n" +
                "    <meta charset=\"UTF-8\">\n" +
                "    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n" +
                "    <title>Your OTP Code</title>\n" +
                "</head>\n" +
                "<body style=\"font-family: Arial, sans-serif; margin: 0; padding: 0; background-color: #f4f6f9;\">\n" +
                "    <table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" style=\"padding: 30px 10px;\">\n" +
                "        <tr>\n" +
                "            <td align=\"center\">\n" +
                "                <table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" style=\"max-width: 500px; background-color: #ffffff; border-radius: 10px;\">\n" +
                "                    <tr>\n" +
                "                        <td align=\"center\" style=\"background-color: #2563eb; padding: 25px; border-radius: 10px 10px 0 0;\">\n" +
                "                            <h1 style=\"color: #ffffff; margin: 0;\">JobHook </h1>\n" +
                "                        </td>\n" +
                "                    </tr>\n" +
                "                    <tr>\n" +
                "                        <td style=\"padding: 30px; color: #333333;\">\n" +
                "                            <h2 style=\"color: #222222;\">Email Verification</h2>\n" +
                "                            <p>Hello "+safeName+",</p>\n" +
                "                            <p>Thank you for registering with Job Portal. Use the OTP below to verify your email address.</p>\n" +
                "                            <div style=\"text-align: center; margin: 30px 0;\">\n" +
                "                                <span style=\"display: inline-block; background-color: #eff6ff; color: #2563eb; padding: 18px 30px; font-size: 30px; font-weight: bold; letter-spacing: 8px; border: 1px dashed #2563eb; border-radius: 8px;\">\n" +
                "                                    " + safeOtp + "\n" +
                "                                </span>\n" +
                "                            </div>\n" +
                "                            <p>This OTP is valid for <b>5 minutes</b>.</p>\n" +
                "                            <p>Please do not share this code with anyone.</p>\n" +
                "                            <p>If you did not request this OTP, please ignore this email.</p>\n" +
                "                            <p>Regards,<br><b>JobHook Team</b></p>\n" +
                "                        </td>\n" +
                "                    </tr>\n" +
                "                    <tr>\n" +
                "                        <td align=\"center\" style=\"background-color: #f8fafc; padding: 18px; color: #64748b; font-size: 12px;\">\n" +
                "                            This is an automated email. Please do not reply.\n" +
                "                        </td>\n" +
                "                    </tr>\n" +
                "                </table>\n" +
                "            </td>\n" +
                "        </tr>\n" +
                "    </table>\n" +
                "</body>\n" +
                "</html>";

    }
}
