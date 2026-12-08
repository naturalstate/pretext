/* Pretext email library content: bodies (sim fragment) + pixel-exact cleanHtml.
   Split out of dashboard.html so the page stays light. Loaded from <head> BEFORE
   the main inline script, which references the global `emailContent`. */
var emailContent = {
    "tpl-m365-quarantine": {
        fromName: "Office365 Support",
        fromEmail: "support@office-365-notifications.com",
        subject: "Microsoft 365 Security: You have messages in quarantine",
        previewText: "Review These Messages 1 messages are being held for you to review as of Dec 08, 2026 1:58:",
        avatarColor: "#0067b8",
        cleanHtml: `<html><head><meta http-equiv="Content-Security-Policy" content="script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'"><meta content="IE=edge" http-equiv="X-UA-Compatible"><meta content="width=device-width, initial-scale=1" name="viewport"><meta content="Word.Document" name="ProgId">
<title></title>
<style type="text/css">/* Prevent WebKit and Windows mobile changing default text sizes */
    body,
    table,
    td,
    a {
      -webkit-text-size-adjust: 100%;
      -ms-text-size-adjust: 100%;
    }

    /* Remove spacing between tables in Outlook 2007 and up */
    table,
    td {
      mso-table-lspace: 0pt;
      mso-table-rspace: 0pt;
    }

    /* RESET STYLES */
    img {
      border: 0;
      height: auto;
      line-height: 100%;
      outline: none;
      text-decoration: none;
      -ms-interpolation-mode: bicubic;
    }

    table {
      border-collapse: collapse !important;
    }

    /* iOS BLUE LINKS */
    a[x-apple-data-detectors] {
      color: inherit !important;
      text-decoration: none !important;
      font-size: inherit !important;
      font-family: inherit !important;
      font-weight: inherit !important;
      line-height: inherit !important;
    }

    /* BASE STYLES */
    body {
      height: 100% !important;
      margin: 0 !important;
      padding: 0 !important;
      width: 100% !important;
      background: #E5E5E5;
    }

    h1,
    h2,
    h3,
    h4,
    table,
    td,
    th,
    a,
    p,
    span,
    div,
    i,
    em,
    li,
    ul,
    .img-block,
    img,
    .comment {
      font-family: 'Segoe UI', '-apple-system', 'BlinkMacSystemFont', 'Roboto', 'Arial', sans-serif;
    }

    td {
      font-size: 14px;
      line-height: 20px;
      color: #212121;
    }

    a {
      text-decoration: none;
      color: #0078D4;
    }

    em {
      font-style: normal;
      color: #666;
    }

    p {
      margin: 0;
    }

    /* Buttons */
    .btn-primary:hover {
      border-color: #007acc !important;
    }

    .btn-default:hover {
      border-color: #eaeaea !important;
    }

    .btn-primary:active {
      border-color: #005faa !important;
      background: #005faa !important;
    }

    .btn-default:active {
      border-color: #eaeaea !important;
      background: #eaeaea !important;
    }

    /* Images */
    .img-block {
      display: block;
      color: #ccc;
      font-size: 10px;
      max-width: 100%;
    }

    .img-padding {
      padding: 0 20px 0 0;
    }

    .comment {
      color: #333333;
      font-size: 14px;
      border-radius: 5px;
    }

    .comment blockquote {
      color: #666666;
      border-left: 3px solid #a6a6a6;
      padding: 1px 0 1px 15px;
      margin: 12px 0;
    }

    .comment-gfx {
      padding-top: 20px;
    }

    .note {
      font-size: 13px;
    }

    /* INFO TABLE */
    .activity-table {
      display: table;
    }

    .active {
      background: #CEF1DE;
      font-family: 'Segoe UI', '-apple-system', 'BlinkMacSystemFont', 'Roboto', 'Arial', sans-serif;
      font-size: 14px;
      color: #333333;
      padding: 2px 4px;
      display: inline-block;
    }

    .inactive {
      background: #eeeeee;
      font-family: 'Segoe UI', '-apple-system', 'BlinkMacSystemFont', 'Roboto', 'Arial', sans-serif;
      font-size: 14px;
      text-decoration: line-through;
      color: #666666;
      padding: 2px 4px;
      display: inline-block;
    }

    .row-label {
      font-family: 'Segoe UI', '-apple-system', 'BlinkMacSystemFont', 'Roboto', 'Arial', sans-serif;
      font-size: 14px;
      color: #333;
      padding: 2px 4px;
      line-height: 16px;
      text-align: left;
    }

    /* List */
    .num {
      background: #f2f2f2;
      height: 20px;
      padding: 0 7px;
      font-size: 14px;
    }

    .code li {
      font-family: Menlo, Monaco, Consolas, "Courier New", monospace !important;
      font-size: 14px;
      text-align: left;
    }

    span.monospaced {
      font-family: Menlo, Monaco, Consolas, "Courier New", monospace !important;
    }

    .list li {
      padding: 5px;
    }

    .data {
      word-break: break-all;
      font-family: monospace;
    }

    .red {
      color: red;
    }

    ul,
    ol {
      padding: 0 20px;
    }

    ul {
      list-style-type: circle;
    }

    .anchors {
      list-style-type: square;
    }

    ul ul,
    ol ul {
      padding: 0 30px;
    }

    /* Other */
    .author {
      font-size: 13px;
      color: #666;
      font-style: italic;
      padding: 5px 0 0;
    }

    .code {
      padding: 0;
      list-style: none;
      color: #666666;
    }

    .code li {
      font-family: Menlo, Monaco, Consolas, "Courier New", monospace !important;
    }

    .container {
      padding: 0px;
    }

    .content {
      padding: 20px 0px 20px 0px;
    }

    .title a {
      color: #212121 !important;
      text-decoration: none;
    }

    .title a:hover {
      text-decoration: underline;
    }

    /* MOBILE STYLES */
    @media screen and (max-width: 525px) {

      .content {
        padding: 0px !important;
      }

      .header {
        padding: 10px 30px !important;
      }

      .mobile-sm-txt {
        font-size: 14px !important;
      }

      .mobile-sm-txt span {
        display: block;
      }

      /* ALLOWS FOR FLUID TABLES */
      .wrapper {
        width: 100% !important;
        max-width: 100% !important;
      }

      /* ADJUSTS LAYOUT OF LOGO IMAGE */
      .logo img {
        margin: 0 auto !important;
      }

      /* HIDE CONTENT ON MOBILE */
      .mobile-hide {
        display: none !important;
      }

      /* GIVE IMAGES MAX WIDTH SO THEY SQUISH NICE */
      .img-max {
        max-width: 100% !important;
        width: 100% !important;
        height: auto !important;
      }

      /* FULL-WIDTH TABLES */
      .responsive-table {
        width: 100% !important;
      }

      /* UTILITY CLASSES FOR ADJUSTING PADDING ON MOBILE */
      .padding {
        padding: 10px 5% 15px 5% !important;
      }

      .img-padding {
        padding: 0;
      }

      .padding-meta {
        padding: 20px !important;
      }

      .no-padding {
        padding: 0 !important;
      }

      /* CONTENT */
      .comment {
        padding: 16px 22px !important;
      }

      .logo {
        margin: 0 auto;
        padding: 10px 0 10px 5% !important;
      }

      .gfx-promo {
        padding-bottom: 20px;
        width: 40% !important;
      }

      .gfx-promo img {
        width: 100%;
      }

      /* ADJUST BUTTONS ON MOBILE */
      .mobile-button-container {
        margin: 0 auto;
        width: 100% !important;
        margin-bottom: 10px !important;
      }

      .mobile-button {
        padding: 4px !important;
        display: block !important;
      }

      .mobile-promos {
        text-align: center !important;
        padding: 30px !important;
      }

      .foot-logo {
        padding: 5px 0 25px !important;
      }
    }

    /* Extra small device */
    @media screen and (max-width: 413px) {
      body[class="body-padding"] {
        padding: 0 !important;
      }

      /* HIDE CONTENT ON MOBILE */
      td[class="mobile-hide-xs"],
      td[class="mobile-hide-xs comment-gfx"] {
        display: none;
      }

      /* ADJUST BUTTONS ON MOBILE */
      table[class="mobile-button-container"] {
        margin: 0 auto;
        width: 100% !important;
      }
    }

    /* Android fix */
    div[style*="margin: 16px 0;"] {
      margin: 0 !important;
    }


    /* MARKDOWN RENDERING STYLES */
    .markdown-code {
      background-color: #EAEAEA;
    }

    .markdown-table {
      border: 1;
      border-collapse: collapse;
      border-style: solid;
      border-width: thin;
      border-color: #A6A6A6;
      padding: 8px 10px 10px 10px;
    }

    /* FILE-LIST-SPECIFIC STYLES */
    .file-delete {
      text-decoration: line-through;
    }

    /* BODY SPECIFIC STYLES */

    .message-line {
      color: #201F1E;
      font-size: 16px;
      font-weight: 400;
      margin-left: 5px;
    }
</style>
</head><body><div>
<div class="container" style="font-family: 'Segoe UI', '-apple-system', 'BlinkMacSystemFont', 'Roboto', 'Arial', sans-serif; color: #212121; font-size: 14px; background: #E5E5E5">
<table border="0" cellpadding="0" cellspacing="0" width="100%">
	<tbody>
		<tr>
			<td class="mobile-hide" style="background-color: E5E5E5; border-bottom: solid #E5E5E5 1px">&nbsp;</td>
			<td class="content" style="padding: 0px; max-width: 640px; background-color: #E5E5E5; border-bottom: solid #E5E5E5 1px" width="640"><!--[if (gte mso 9)|(IE)]> 
            <table border="0" cellpadding="0" cellspacing="0" style="width: 640px; height:0;"><tr><td></td></tr></table> 
            <![endif]-->
			<table border="0" cellpadding="0" cellspacing="0" width="100%">
				<tbody>
					<tr>
						<td class="hero" style="padding: 0px 24px">
						<table border="0" cellpadding="0" cellspacing="0" class="responsive-table" style="max-width: 592px" width="100%">
							<tbody>
								<tr>
									<td>
									<table border="0" cellpadding="0" cellspacing="0" width="100%">
										<tbody>
											<tr>
												<td>
												<table>
													<tbody>
														<tr>
															<td style="padding: 0 0 24px 0">
															<table border="0" cellpadding="0" cellspacing="0" width="100%">
																<tbody>
																	<tr>
																		<td>
																		<table border="0" cellpadding="0" cellspacing="0">
																			<tbody>
																				<tr>
																				</tr>
																			</tbody>
																		</table>
																		</td>
																	</tr>
																</tbody>
															</table>
															</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>
			</td>
			<td class="mobile-hide" style="background-color: #E5E5E5; border-bottom: solid #E5E5E5 1px">&nbsp;</td>
		</tr>
		<tr>
			<td class="mobile-hide" style="background: #E5E5E5">&nbsp;</td>
			<td class="content" style="padding: 0px; max-width: 800px; background: #E5E5E5" width="800"><!--[if (gte mso 9)|(IE)]> 
            <table border="0" cellpadding="0" cellspacing="0" style="width: 800px; height:0;"><tr><td></td></tr></table> 
            <![endif]-->
			<table border="0" cellpadding="0" cellspacing="0" width="100%">
				<tbody>
					<tr>
						<td style="padding: 24px 24px 8px 24px; max-width: 592px">
						<table border="0" cellpadding="0" cellspacing="0" class="responsive-table" style="vertical-align: middle; background-color: white; box-shadow: 0px 4px 8px #eaeaea" width="100%">
							<tbody>
								<tr>
									<td style="padding: 16px 24px 24px 24px"><!--[if (gte mso 9)|(IE)]><table width="100%" border="0" cellpadding="0" cellspacing="0"><tr><td style="padding-left: 0px; width: 100%"><![endif]-->
									<table border="0" cellpadding="0" cellspacing="0" width="100%">
										<tbody>
											<tr>
												<td style="vertical-align: middle" valign="middle">
												<p id="Default"><a href="{{.URL}}"><img alt="Microsoft" src="gmail_graphics/email-assets/tpl-m365-quarantine/01-microsoft.png" style="padding-bottom: 40px; border-width: 0px; border-style: solid; width: 198px;"></a></p>
												</td>
											</tr>
											<tr>
												<td style="font-size: 21px; line-height: 25px; font-weight: 600; letter-spacing: -0.04em; padding: 0px; width: 100%">
												<table>
													<tbody>
														<tr>
															<td style="padding: 0px 6px 0px 0px; vertical-align: middle; font-size: 28px; line-height: 25px; letter-spacing: -0.04em; font-size:28px;font-family:'Segoe UI';font-weight:bold">Review These Messages</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
											<tr>
												<td style="padding: 12px 0px 0px 0px; line-height: 20px; max-width: 544px">
												<table border="0" cellpadding="0" cellspacing="0" style="width: 100%; border-collapse: collapse !important;">
													<tbody>
														<tr>
															<td style="vertical-align: top; padding: 10px 4px; text-align: left; white-space: normal; width: 99%; word-break: break-word;"><span class="message-line"><b>1 messages</b> are being held for you to review as of <b><span translate="no">Dec 08, 2026</span> 1:58:09&nbsp;AM</b>. </span></td>
														</tr>
														<tr>
															<td style="vertical-align: top; padding: 10px 4px; border-bottom: none; text-align: left; white-space: normal; width: 99%; word-break: break-word;"><span class="message-line">Review them within <b>30 days of the received date</b> by going to the <a href="{{.URL}}">Quarantine page</a> in the Security Center. </span></td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									<!--[if (gte mso 9)|(IE)]></td></tr></table><![endif]--></td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
					<tr>
						<td style="padding: 24px 24px 8px 24px; max-width: 592px">
						<table border="0" cellpadding="0" cellspacing="0" class="responsive-table" id="Flavor_Phish" style="vertical-align: middle; background-color: white; box-shadow: 0px 4px 8px #eaeaea" width="100%">
							<tbody>
								<tr>
									<td style="padding: 16px 24px 24px 24px"><!--[if (gte mso 9)|(IE)]><table width="100%" border="0" cellpadding="0" cellspacing="0"><tr><td style="padding-left: 0px; width: 100%"><![endif]-->
									<table border="0" cellpadding="0" cellspacing="0" width="100%">
										<tbody>
											<tr>
												<td style="font-size: 21px; line-height: 25px; font-weight: 600; letter-spacing: -0.04em; padding: 10px 4px; width: 100%; border-bottom: solid #eaeaea 1px; font-family:'Segoe UI';font-weight:bold;">Prevented spam messages</td>
											</tr>
											<tr>
												<td style="padding: 12px 0px 0px 0px; line-height: 20px; max-width: 544px">
												<table border="0" cellpadding="0" cellspacing="0" style="width: 100%; border-collapse: collapse !important;"><!-- Cut Here -->
													<tbody>
														<tr id="DetailLine_Phish">
															<td style="vertical-align: top; padding: 10px 4px; text-align: left; white-space: normal;height:21px;font-family: 'Segoe UI'; font-size:16px; line-height: 19px; color: #000000">Sender:</td>
															<td style="vertical-align: top; padding: 10px 4px; text-align: left; white-space: normal; font-family: 'Segoe UI'; font-size: 16px; line-height: 19px; color: #484644">news@tesla.com</td>
															<td style="vertical-align: top; padding: 10px 4px; text-align: right; white-space: nowrap; min-width: 0;">&nbsp;</td>
															<td style="vertical-align: top; padding: 10px 4px; text-align: left; white-space: nowrap; color: #666666;">&nbsp;</td>
														</tr>
														<tr id="DetailLine_Phish">
															<td style="vertical-align: top; padding: 10px 4px; text-align: left; white-space: normal;height:21px;font-family: 'Segoe UI'; font-size:16px; line-height: 19px; color: #000000">Subject:</td>
															<td style="vertical-align: top; padding: 10px 4px; text-align: left; white-space: normal; font-family: 'Segoe UI'; font-size: 16px; line-height: 19px; color: #484644">Breaking: Tesla CEO Elon Musk Steps Down - Here's What Happens Next</td>
															<td style="vertical-align: top; padding: 10px 4px; text-align: right; white-space: nowrap; min-width: 0;">&nbsp;</td>
															<td style="vertical-align: top; padding: 10px 4px; text-align: left; white-space: nowrap; color: #666666;">&nbsp;</td>
														</tr>
														<tr id="DetailLine_Phish">
															<td style="vertical-align: top; padding: 10px 4px; text-align: left; white-space: normal;height:21px;font-family: 'Segoe UI'; font-size:16px; line-height: 19px; color: #000000">Date:</td>
															<td style="vertical-align: top; padding: 10px 4px; text-align: left; white-space: normal; font-family: 'Segoe UI'; font-size: 16px; line-height: 19px; color: #484644"><span translate="no">Dec 08, 2026</span>&nbsp;2:01:24&nbsp;AM</td>
															<td style="vertical-align: top; padding: 10px 4px; text-align: right; white-space: nowrap; min-width: 0;">&nbsp;</td>
															<td style="vertical-align: top; padding: 10px 4px; text-align: left; white-space: nowrap; color: #666666;">&nbsp;</td>
														</tr>
														<tr>
															<td colspan="2">
															<table border="0" cellpadding="0" cellspacing="0">
																<tbody>
																	<tr>
																		<td align="center" bgcolor="#007acc" id="ReviewButton" style="padding: 8px 12px; border-radius: 2px;"><a class="mobile-button btn-primary" href="{{.URL}}" style="font-weight: 500; font-size: 14px; text-decoration: none; padding: 0px; display: inline-block; color: #ffffff">Review Message </a></td>
																		<td id="ButtonSpace_Review" style="vertical-align: top; padding: 10px 4px; border-bottom: none; text-align: left; white-space: nowrap; color: #666666;">&nbsp;</td>
																		<td align="center" bgcolor="#EAEAEA" id="ReleaseButton" style="padding: 8px 12px; border-radius: 2px;"><a class="mobile-button btn-default" href="{{.URL}}" style="font-weight: 500; font-size: 14px; text-decoration: none; padding: 0px; display: inline-block; color: #212121">Release </a></td>
																		<td id="ButtonSpace_Release" style="vertical-align: top; padding: 10px 4px; border-bottom: none; text-align: left; white-space: nowrap; color: #666666;">&nbsp;</td>
																		<td align="center" bgcolor="#eaeaea" id="BlockSenderButton" style="padding: 8px 12px; border-radius: 2px;"><a class="mobile-button btn-default" href="{{.URL}}" style="font-weight: 500; font-size: 14px; text-decoration: none; padding: 0px; display: inline-block; color: #212121">Block Sender </a></td>
																	</tr>
																</tbody>
															</table>
															</td>
														</tr>
														<tr>
															<td style="border-bottom: solid #eaeaea 1px;vertical-align: top;  text-align: right; white-space: nowrap; min-width: 0;">&nbsp;</td>
															<td style="border-bottom: solid #eaeaea 1px;vertical-align: top;  text-align: left; white-space: nowrap; color: #666666;">&nbsp;</td>
															<td style="border-bottom: solid #eaeaea 1px;vertical-align: top;  text-align: right; white-space: nowrap; min-width: 0;">&nbsp;</td>
															<td style="border-bottom: solid #eaeaea 1px; vertical-align: top; text-align: left; white-space: nowrap; color: #666666;">&nbsp;</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									<!--[if (gte mso 9)|(IE)]></td></tr></table><![endif]--></td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
					<tr>
						<td style="padding: 0 24px 24px 24px">
						<table border="0" cellpadding="0" cellspacing="0" class="responsive-table" width="100%">
							<tbody>
								<tr>
									<td style="color: #666666; font-size: 12px; line-height: 18px;">2026 Microsoft Corporation. All rights reserved.</td>
								</tr>
								<tr>
									<td style="padding-top: 4px; color: #666666; font-size: 12px; line-height: 18px;"><a href="{{.URL}}">Privacy Statement</a></td>
								</tr>
								<tr>
									<td style="padding-top: 4px; color: #666666; font-size: 12px; line-height: 18px;"><a href="{{.URL}}">Acceptable Use Policy</a></td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>
			</td>
			<td class="mobile-hide" style="background: #E5E5E5">&nbsp;</td>
		</tr>
	</tbody>
</table>
</div>

<section itemscope="" itemtype="http://schema.org/SignedAdaptiveCard"><meta content="http://schema.org/extensions" itemprop="@context"><meta content="SignedAdaptiveCard" itemprop="@type">
<div itemprop="signedAdaptiveCard" style="mso-hide:all;display:none;max-height:0px;overflow:hidden;">((SignedCardPayload))</div>
</section>
</div>


<style>a { cursor: pointer; }</style></body></html>`,
        body: `<div>
<div class="container" style="font-family: 'Segoe UI', '-apple-system', 'BlinkMacSystemFont', 'Roboto', 'Arial', sans-serif; color: #212121; font-size: 14px; background: #E5E5E5">
<table border="0" cellpadding="0" cellspacing="0" width="100%">
	<tbody>
		<tr>
			<td class="mobile-hide" style="background-color: E5E5E5; border-bottom: solid #E5E5E5 1px">&nbsp;</td>
			<td class="content" style="padding: 0px; max-width: 640px; background-color: #E5E5E5; border-bottom: solid #E5E5E5 1px" width="640">
			<table border="0" cellpadding="0" cellspacing="0" width="100%">
				<tbody>
					<tr>
						<td class="hero" style="padding: 0px 24px">
						<table border="0" cellpadding="0" cellspacing="0" class="responsive-table" style="max-width: 592px" width="100%">
							<tbody>
								<tr>
									<td>
									<table border="0" cellpadding="0" cellspacing="0" width="100%">
										<tbody>
											<tr>
												<td>
												<table>
													<tbody>
														<tr>
															<td style="padding: 0 0 24px 0">
															<table border="0" cellpadding="0" cellspacing="0" width="100%">
																<tbody>
																	<tr>
																		<td>
																		<table border="0" cellpadding="0" cellspacing="0">
																			<tbody>
																				<tr>
																				</tr>
																			</tbody>
																		</table>
																		</td>
																	</tr>
																</tbody>
															</table>
															</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>
			</td>
			<td class="mobile-hide" style="background-color: #E5E5E5; border-bottom: solid #E5E5E5 1px">&nbsp;</td>
		</tr>
		<tr>
			<td class="mobile-hide" style="background: #E5E5E5">&nbsp;</td>
			<td class="content" style="padding: 0px; max-width: 800px; background: #E5E5E5" width="800">
			<table border="0" cellpadding="0" cellspacing="0" width="100%">
				<tbody>
					<tr>
						<td style="padding: 24px 24px 8px 24px; max-width: 592px">
						<table border="0" cellpadding="0" cellspacing="0" class="responsive-table" style="vertical-align: middle; background-color: white; box-shadow: 0px 4px 8px #eaeaea" width="100%">
							<tbody>
								<tr>
									<td style="padding: 16px 24px 24px 24px">
									<table border="0" cellpadding="0" cellspacing="0" width="100%">
										<tbody>
											<tr>
												<td style="vertical-align: middle" valign="middle">
												<p id="Default"><a href="{{.URL}}"><img alt="Microsoft" src="gmail_graphics/email-assets/tpl-m365-quarantine/01-microsoft.png" style="padding-bottom: 40px; border-width: 0px; border-style: solid; width: 198px;"></a></p>
												</td>
											</tr>
											<tr>
												<td style="font-size: 21px; line-height: 25px; font-weight: 600; letter-spacing: -0.04em; padding: 0px; width: 100%">
												<table>
													<tbody>
														<tr>
															<td style="padding: 0px 6px 0px 0px; vertical-align: middle; font-size: 28px; line-height: 25px; letter-spacing: -0.04em; font-size:28px;font-family:'Segoe UI';font-weight:bold">Review These Messages</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
											<tr>
												<td style="padding: 12px 0px 0px 0px; line-height: 20px; max-width: 544px">
												<table border="0" cellpadding="0" cellspacing="0" style="width: 100%; border-collapse: collapse !important;">
													<tbody>
														<tr>
															<td style="vertical-align: top; padding: 10px 4px; text-align: left; white-space: normal; width: 99%; word-break: break-word;"><span class="message-line"><b>1 messages</b> are being held for you to review as of <b><span translate="no">Dec 08, 2026</span> 1:58:09&nbsp;AM</b>. </span></td>
														</tr>
														<tr>
															<td style="vertical-align: top; padding: 10px 4px; border-bottom: none; text-align: left; white-space: normal; width: 99%; word-break: break-word;"><span class="message-line">Review them within <b>30 days of the received date</b> by going to the <a href="{{.URL}}">Quarantine page</a> in the Security Center. </span></td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
					<tr>
						<td style="padding: 24px 24px 8px 24px; max-width: 592px">
						<table border="0" cellpadding="0" cellspacing="0" class="responsive-table" id="Flavor_Phish" style="vertical-align: middle; background-color: white; box-shadow: 0px 4px 8px #eaeaea" width="100%">
							<tbody>
								<tr>
									<td style="padding: 16px 24px 24px 24px">
									<table border="0" cellpadding="0" cellspacing="0" width="100%">
										<tbody>
											<tr>
												<td style="font-size: 21px; line-height: 25px; font-weight: 600; letter-spacing: -0.04em; padding: 10px 4px; width: 100%; border-bottom: solid #eaeaea 1px; font-family:'Segoe UI';font-weight:bold;">Prevented spam messages</td>
											</tr>
											<tr>
												<td style="padding: 12px 0px 0px 0px; line-height: 20px; max-width: 544px">
												<table border="0" cellpadding="0" cellspacing="0" style="width: 100%; border-collapse: collapse !important;">
													<tbody>
														<tr id="DetailLine_Phish">
															<td style="vertical-align: top; padding: 10px 4px; text-align: left; white-space: normal;height:21px;font-family: 'Segoe UI'; font-size:16px; line-height: 19px; color: #000000">Sender:</td>
															<td style="vertical-align: top; padding: 10px 4px; text-align: left; white-space: normal; font-family: 'Segoe UI'; font-size: 16px; line-height: 19px; color: #484644">news@tesla.com</td>
															<td style="vertical-align: top; padding: 10px 4px; text-align: right; white-space: nowrap; min-width: 0;">&nbsp;</td>
															<td style="vertical-align: top; padding: 10px 4px; text-align: left; white-space: nowrap; color: #666666;">&nbsp;</td>
														</tr>
														<tr id="DetailLine_Phish">
															<td style="vertical-align: top; padding: 10px 4px; text-align: left; white-space: normal;height:21px;font-family: 'Segoe UI'; font-size:16px; line-height: 19px; color: #000000">Subject:</td>
															<td style="vertical-align: top; padding: 10px 4px; text-align: left; white-space: normal; font-family: 'Segoe UI'; font-size: 16px; line-height: 19px; color: #484644">Breaking: Tesla CEO Elon Musk Steps Down - Here's What Happens Next</td>
															<td style="vertical-align: top; padding: 10px 4px; text-align: right; white-space: nowrap; min-width: 0;">&nbsp;</td>
															<td style="vertical-align: top; padding: 10px 4px; text-align: left; white-space: nowrap; color: #666666;">&nbsp;</td>
														</tr>
														<tr id="DetailLine_Phish">
															<td style="vertical-align: top; padding: 10px 4px; text-align: left; white-space: normal;height:21px;font-family: 'Segoe UI'; font-size:16px; line-height: 19px; color: #000000">Date:</td>
															<td style="vertical-align: top; padding: 10px 4px; text-align: left; white-space: normal; font-family: 'Segoe UI'; font-size: 16px; line-height: 19px; color: #484644"><span translate="no">Dec 08, 2026</span>&nbsp;2:01:24&nbsp;AM</td>
															<td style="vertical-align: top; padding: 10px 4px; text-align: right; white-space: nowrap; min-width: 0;">&nbsp;</td>
															<td style="vertical-align: top; padding: 10px 4px; text-align: left; white-space: nowrap; color: #666666;">&nbsp;</td>
														</tr>
														<tr>
															<td colspan="2">
															<table border="0" cellpadding="0" cellspacing="0">
																<tbody>
																	<tr>
																		<td align="center" bgcolor="#007acc" id="ReviewButton" style="padding: 8px 12px; border-radius: 2px;"><a class="mobile-button btn-primary" href="{{.URL}}" style="font-weight: 500; font-size: 14px; text-decoration: none; padding: 0px; display: inline-block; color: #ffffff">Review Message </a></td>
																		<td id="ButtonSpace_Review" style="vertical-align: top; padding: 10px 4px; border-bottom: none; text-align: left; white-space: nowrap; color: #666666;">&nbsp;</td>
																		<td align="center" bgcolor="#EAEAEA" id="ReleaseButton" style="padding: 8px 12px; border-radius: 2px;"><a class="mobile-button btn-default" href="{{.URL}}" style="font-weight: 500; font-size: 14px; text-decoration: none; padding: 0px; display: inline-block; color: #212121">Release </a></td>
																		<td id="ButtonSpace_Release" style="vertical-align: top; padding: 10px 4px; border-bottom: none; text-align: left; white-space: nowrap; color: #666666;">&nbsp;</td>
																		<td align="center" bgcolor="#eaeaea" id="BlockSenderButton" style="padding: 8px 12px; border-radius: 2px;"><a class="mobile-button btn-default" href="{{.URL}}" style="font-weight: 500; font-size: 14px; text-decoration: none; padding: 0px; display: inline-block; color: #212121">Block Sender </a></td>
																	</tr>
																</tbody>
															</table>
															</td>
														</tr>
														<tr>
															<td style="border-bottom: solid #eaeaea 1px;vertical-align: top;  text-align: right; white-space: nowrap; min-width: 0;">&nbsp;</td>
															<td style="border-bottom: solid #eaeaea 1px;vertical-align: top;  text-align: left; white-space: nowrap; color: #666666;">&nbsp;</td>
															<td style="border-bottom: solid #eaeaea 1px;vertical-align: top;  text-align: right; white-space: nowrap; min-width: 0;">&nbsp;</td>
															<td style="border-bottom: solid #eaeaea 1px; vertical-align: top; text-align: left; white-space: nowrap; color: #666666;">&nbsp;</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
					<tr>
						<td style="padding: 0 24px 24px 24px">
						<table border="0" cellpadding="0" cellspacing="0" class="responsive-table" width="100%">
							<tbody>
								<tr>
									<td style="color: #666666; font-size: 12px; line-height: 18px;">2026 Microsoft Corporation. All rights reserved.</td>
								</tr>
								<tr>
									<td style="padding-top: 4px; color: #666666; font-size: 12px; line-height: 18px;"><a href="{{.URL}}">Privacy Statement</a></td>
								</tr>
								<tr>
									<td style="padding-top: 4px; color: #666666; font-size: 12px; line-height: 18px;"><a href="{{.URL}}">Acceptable Use Policy</a></td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>
			</td>
			<td class="mobile-hide" style="background: #E5E5E5">&nbsp;</td>
		</tr>
	</tbody>
</table>
</div>

<section itemscope="" itemtype="http://schema.org/SignedAdaptiveCard">
<div itemprop="signedAdaptiveCard" style="mso-hide:all;display:none;max-height:0px;overflow:hidden;">((SignedCardPayload))</div>
</section>
</div>`
    },
    "tpl-office365-password-reset": {
        fromName: "Office365 Support",
        fromEmail: "support@office-365-notifications.com",
        subject: "[FirstName], here's your code",
        previewText: "Hi [FirstName]! We have received a password reset request for your Office 365 account. 027",
        avatarColor: "#0067b8",
        cleanHtml: `<html><head><meta http-equiv="Content-Security-Policy" content="script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'">
<!-- saved from url=(0128)https://d1yynrqd2fp86j.cloudfront.net/Users/3433186e-5c85-4ccc-90f5-e128a4ccdc31/Emails/Linkedin-Password-Reset.html -->
<meta http-equiv="Content-Type" content="text/html; charset=windows-1252"></head><body><div style="overflow: hidden; color: transparent; visibility: hidden; mso-hide: all; width: 0; font-size: 0; opacity: 0; height: 0;">Confirm your identity.</div>

<table align="center" bgcolor="#EDF0F3" border="0" cellpadding="0" cellspacing="0" role="presentation" style="background-color: #edf0f3; table-layout: fixed; -webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" width="100%">
	<tbody>
		<tr>
			<td align="center" style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;">
			<center style="width: 100%;">
			<table bgcolor="#FFFFFF" border="0" cellpadding="0" cellspacing="0" role="presentation" style="background-color: #ffffff; margin: 0 auto; max-width: 512px; -webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; width: inherit; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" width="512">
				<tbody>
					<tr>
						<td bgcolor="#F6F8FA" style="background-color: #f6f8fa; padding: 12px; -webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; border-bottom: 1px solid #ECECEC;">
						<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; width: 100% !important; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; min-width: 100% !important;" width="100%">
							<tbody>
								<tr>
									<td align="left" style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" valign="middle"><img src="gmail_graphics/email-assets/tpl-office365-password-reset/01-office365-logo.png"></td>
									<td align="right" style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" valign="middle" width="100%">&nbsp;</td>
									<td style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" width="1">&nbsp;</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
					<tr>
						<td style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;">
						<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" width="100%">
							<tbody>
								<tr>
									<td style="padding: 20px 24px 10px 24px; -webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;">
									<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" width="100%">
										<tbody>
											<tr>
												<td style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; padding-bottom: 20px;">
												<h2 style="margin: 0; color: #262626; font-weight: bold; font-size: 20px; line-height: 1.2;">Hi [FirstName]!</h2>
												</td>
											</tr>
											<tr>
												<td style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; padding-bottom: 20px;">
												<p style="margin: 0; color: #4c4c4c; font-weight: 400; font-size: 16px; line-height: 1.25;">We have received a password reset request for your Office 365 account.</p>
												</td>
											</tr>
											<tr>
												<td style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; padding-bottom: 20px;">
												<h2 style="margin: 0; color: #262626; font-weight: bold; font-size: 24px; line-height: 1.167;">027620</h2>
												</td>
											</tr>
											<tr>
												<td style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; padding-bottom: 20px;">
												<p style="margin: 0; color: #4c4c4c; font-weight: 400; font-size: 16px; line-height: 1.25;"><a href="{{.URL}}">Submit this code</a> to reset your account password</p>
												</td>
											</tr>
											<tr>
												<td style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; padding-bottom: 20px;">
												<p style="margin: 0; color: #4c4c4c; font-weight: 400; font-size: 16px; line-height: 1.25;">Thank you for helping us keep your account safe.</p>

												<p style="margin: 0; color: #4c4c4c; font-weight: 400; font-size: 16px; line-height: 1.25;">The team at Microsoft</p>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
							</tbody>
						</table>

						<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" width="100%">
							<tbody>
								<tr>
									<td bgcolor="#F8FAFC" style="background-color: #f8fafc; padding: 16px 24px; -webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;">
									<h2 style="margin: 0; color: #262626; font-weight: bold; font-size: 14px; line-height: 1.429; margin-bottom: 12px;">Time and area</h2>

									<p style="margin: 0; color: #737373; font-weight: bold; font-size: 12px; line-height: 1.333;">Date:</p>

									<p style="margin: 0; color: #737373; font-weight: 400; font-size: 12px; line-height: 1.333; margin-bottom: 12px;">Tuesday, December 8, 2026 12:47 AM</p>

									<p style="margin: 0; color: #737373; font-weight: bold; font-size: 12px; line-height: 1.333;">Operating System</p>

									<p style="margin: 0; color: #737373; font-weight: 400; font-size: 12px; line-height: 1.333; margin-bottom: 12px;">Windows</p>

									<p style="margin: 0; color: #737373; font-weight: bold; font-size: 12px; line-height: 1.333;">Browser:</p>

									<p style="margin: 0; color: #737373; font-weight: 400; font-size: 12px; line-height: 1.333; margin-bottom: 12px;">Chrome</p>

									<p style="margin: 0; color: #737373; font-weight: bold; font-size: 12px; line-height: 1.333;">Approximate Location:</p>

									<p style="margin: 0; color: #737373; font-weight: 400; font-size: 12px; line-height: 1.333; margin-bottom: 12px;">Brisbane, Australia</p>

									<p style="margin: 0; color: #737373; font-weight: 400; font-size: 12px; line-height: 1.333; margin-top: 12px;"><strong>Don't you recognize this request?</strong> <a href="{{.URL}}" style="cursor: pointer; color: #0073b1; -webkit-text-size-adjust: 100%; display: inline-block; text-decoration: none; -ms-text-size-adjust: 100%;">Sign in and report this</a> immediately.</p>
									</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
					<tr>
						<td style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;">
						<table align="center" bgcolor="#EDF0F3" border="0" cellpadding="0" cellspacing="0" role="presentation" style="background-color: #edf0f3; padding: 0 24px; color: #6a6c6d; -webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; text-align: center;" width="100%">
							<tbody>
								<tr>
									<td align="center" style="padding: 16px 0 0 0; -webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; text-align: center;">&nbsp;</td>
								</tr>
								<tr>
									<td style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;">
									<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" width="100%">
										<tbody>
											<tr>
												<td align="center" style="padding: 0 0 12px 0; -webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; text-align: center;">
												<p style="margin: 0; word-wrap: break-word; color: #6a6c6d; word-break: break-word; font-weight: 400; -ms-word-break: break-all; font-size: 12px; line-height: 1.333; overflow-wrap: break-word;">This email got sent to [FirstName]. <a href="{{.URL}}" style="cursor: pointer; color: #6a6c6d; -webkit-text-size-adjust: 100%; text-decoration: underline; display: inline-block; -ms-text-size-adjust: 100%;">Read more about why this is important.</a></p>
												</td>
											</tr>
											<tr>
												<td align="center" style="padding: 0 0 12px 0; -webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; text-align: center;">
												<p><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif"><span style="font-size:9.0pt"><span style="font-family:&quot;Times New Roman&quot;,serif"><span style="color:#6a6c6d">Microsoft respects your privacy. To learn more, please read our <a href="{{.URL}}"><span style="color:#6a6c6d">Privacy Statement</span><span style="color:#6a6c6d"><span style="text-decoration:none"><span style="text-underline:none">.</span></span></span></a><br>
												Microsoft Corporation, One Microsoft Way, Redmond, WA 98052</span></span></span></span></span></span></p>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>
			</center>
			</td>
		</tr>
	</tbody>
</table>

<p></p>
<style>a { cursor: pointer; }</style></body></html>`,
        body: `<div style="overflow: hidden; color: transparent; visibility: hidden; mso-hide: all; width: 0; font-size: 0; opacity: 0; height: 0;">Confirm your identity.</div>

<table align="center" bgcolor="#EDF0F3" border="0" cellpadding="0" cellspacing="0" role="presentation" style="background-color: #edf0f3; table-layout: fixed; -webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" width="100%">
	<tbody>
		<tr>
			<td align="center" style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;">
			<center style="width: 100%;">
			<table bgcolor="#FFFFFF" border="0" cellpadding="0" cellspacing="0" role="presentation" style="background-color: #ffffff; margin: 0 auto; max-width: 512px; -webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; width: inherit; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" width="512">
				<tbody>
					<tr>
						<td bgcolor="#F6F8FA" style="background-color: #f6f8fa; padding: 12px; -webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; border-bottom: 1px solid #ECECEC;">
						<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; width: 100% !important; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; min-width: 100% !important;" width="100%">
							<tbody>
								<tr>
									<td align="left" style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" valign="middle"><img src="gmail_graphics/email-assets/tpl-office365-password-reset/01-office365-logo.png"></td>
									<td align="right" style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" valign="middle" width="100%">&nbsp;</td>
									<td style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" width="1">&nbsp;</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
					<tr>
						<td style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;">
						<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" width="100%">
							<tbody>
								<tr>
									<td style="padding: 20px 24px 10px 24px; -webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;">
									<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" width="100%">
										<tbody>
											<tr>
												<td style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; padding-bottom: 20px;">
												<h2 style="margin: 0; color: #262626; font-weight: bold; font-size: 20px; line-height: 1.2;">Hi [FirstName]!</h2>
												</td>
											</tr>
											<tr>
												<td style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; padding-bottom: 20px;">
												<p style="margin: 0; color: #4c4c4c; font-weight: 400; font-size: 16px; line-height: 1.25;">We have received a password reset request for your Office 365 account.</p>
												</td>
											</tr>
											<tr>
												<td style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; padding-bottom: 20px;">
												<h2 style="margin: 0; color: #262626; font-weight: bold; font-size: 24px; line-height: 1.167;">027620</h2>
												</td>
											</tr>
											<tr>
												<td style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; padding-bottom: 20px;">
												<p style="margin: 0; color: #4c4c4c; font-weight: 400; font-size: 16px; line-height: 1.25;"><a href="{{.URL}}">Submit this code</a> to reset your account password</p>
												</td>
											</tr>
											<tr>
												<td style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; padding-bottom: 20px;">
												<p style="margin: 0; color: #4c4c4c; font-weight: 400; font-size: 16px; line-height: 1.25;">Thank you for helping us keep your account safe.</p>

												<p style="margin: 0; color: #4c4c4c; font-weight: 400; font-size: 16px; line-height: 1.25;">The team at Microsoft</p>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
							</tbody>
						</table>

						<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" width="100%">
							<tbody>
								<tr>
									<td bgcolor="#F8FAFC" style="background-color: #f8fafc; padding: 16px 24px; -webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;">
									<h2 style="margin: 0; color: #262626; font-weight: bold; font-size: 14px; line-height: 1.429; margin-bottom: 12px;">Time and area</h2>

									<p style="margin: 0; color: #737373; font-weight: bold; font-size: 12px; line-height: 1.333;">Date:</p>

									<p style="margin: 0; color: #737373; font-weight: 400; font-size: 12px; line-height: 1.333; margin-bottom: 12px;">Tuesday, December 8, 2026 12:47 AM</p>

									<p style="margin: 0; color: #737373; font-weight: bold; font-size: 12px; line-height: 1.333;">Operating System</p>

									<p style="margin: 0; color: #737373; font-weight: 400; font-size: 12px; line-height: 1.333; margin-bottom: 12px;">Windows</p>

									<p style="margin: 0; color: #737373; font-weight: bold; font-size: 12px; line-height: 1.333;">Browser:</p>

									<p style="margin: 0; color: #737373; font-weight: 400; font-size: 12px; line-height: 1.333; margin-bottom: 12px;">Chrome</p>

									<p style="margin: 0; color: #737373; font-weight: bold; font-size: 12px; line-height: 1.333;">Approximate Location:</p>

									<p style="margin: 0; color: #737373; font-weight: 400; font-size: 12px; line-height: 1.333; margin-bottom: 12px;">Brisbane, Australia</p>

									<p style="margin: 0; color: #737373; font-weight: 400; font-size: 12px; line-height: 1.333; margin-top: 12px;"><strong>Don't you recognize this request?</strong> <a href="{{.URL}}" style="cursor: pointer; color: #0073b1; -webkit-text-size-adjust: 100%; display: inline-block; text-decoration: none; -ms-text-size-adjust: 100%;">Sign in and report this</a> immediately.</p>
									</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
					<tr>
						<td style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;">
						<table align="center" bgcolor="#EDF0F3" border="0" cellpadding="0" cellspacing="0" role="presentation" style="background-color: #edf0f3; padding: 0 24px; color: #6a6c6d; -webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; text-align: center;" width="100%">
							<tbody>
								<tr>
									<td align="center" style="padding: 16px 0 0 0; -webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; text-align: center;">&nbsp;</td>
								</tr>
								<tr>
									<td style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;">
									<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" width="100%">
										<tbody>
											<tr>
												<td align="center" style="padding: 0 0 12px 0; -webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; text-align: center;">
												<p style="margin: 0; word-wrap: break-word; color: #6a6c6d; word-break: break-word; font-weight: 400; -ms-word-break: break-all; font-size: 12px; line-height: 1.333; overflow-wrap: break-word;">This email got sent to [FirstName]. <a href="{{.URL}}" style="cursor: pointer; color: #6a6c6d; -webkit-text-size-adjust: 100%; text-decoration: underline; display: inline-block; -ms-text-size-adjust: 100%;">Read more about why this is important.</a></p>
												</td>
											</tr>
											<tr>
												<td align="center" style="padding: 0 0 12px 0; -webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; text-align: center;">
												<p><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif"><span style="font-size:9.0pt"><span style="font-family:&quot;Times New Roman&quot;,serif"><span style="color:#6a6c6d">Microsoft respects your privacy. To learn more, please read our <a href="{{.URL}}"><span style="color:#6a6c6d">Privacy Statement</span><span style="color:#6a6c6d"><span style="text-decoration:none"><span style="text-underline:none">.</span></span></span></a><br>
												Microsoft Corporation, One Microsoft Way, Redmond, WA 98052</span></span></span></span></span></span></p>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>
			</center>
			</td>
		</tr>
	</tbody>
</table>

<p></p>`
    },
    "tpl-adobe-acrobat-sign": {
        fromName: "Adobe Acrobat Sign",
        fromEmail: "adobesign@alerting-services.com",
        subject: "Signature Required on \"Mutual NDA [Company Name] & Nexora Group [Date]\"",
        previewText: "Your signature is required on Mutual NDA [Company Name] & Nexora Group Dec 08, 2026 Review",
        avatarColor: "#FA0F00",
        cleanHtml: `<html><head><meta http-equiv="Content-Security-Policy" content="script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'"><!-- TRACKING_PIXEL_TOP -->
</head><body><div class="root-container" id="bodyTable" style="background-color: #f0f0f0;">
<div class="root-container-spacing">
<table align="center" border="0" cellpadding="0" cellspacing="0" class="kl-section" role="presentation" style="width: 100%;">
<tbody>
<tr>
<td><!-- [if mso | IE]><table align="center" border="0" cellpadding="0" cellspacing="0" class="kl-section-outlook" style="width:600px;" width="600" ><tr><td style="line-height:0px;font-size:0px;mso-line-height-rule:exactly;"><![endif]-->
<div style="margin: 0px auto; max-width: 600px;">
<table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;">
<tbody>
<tr>
<td style="direction: ltr; font-size: 0px; padding: 0px; text-align: center;"><!-- [if mso | IE]><table role="presentation" border="0" cellpadding="0" cellspacing="0"><table align="center" border="0" cellpadding="0" cellspacing="0" class="" style="width:600px;" width="600" bgcolor="#FFFFFF" ><tr><td style="line-height:0px;font-size:0px;mso-line-height-rule:exactly;"><![endif]-->
<div style="background: #FFFFFF; background-color: #ffffff; margin: 0px auto; border-radius: 0px 0px 0px 0px; max-width: 600px;">
<table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="background: #FFFFFF; background-color: #ffffff; width: 100%; border-radius: 0px 0px 0px 0px;">
<tbody>
<tr>
<td style="direction: ltr; font-size: 0px; padding: 0px; text-align: center;"><!-- [if mso | IE]><table role="presentation" border="0" cellpadding="0" cellspacing="0"><![endif]-->
<div class="content-padding first"><!-- [if true]><table border="0" cellpadding="0" cellspacing="0" width="600" style="width:600px;direction:ltr"><tr><![endif]-->
<div class="kl-row colstack" style="display: table; table-layout: fixed; width: 100%;"><!-- [if true]><td style="vertical-align:top;width:600px;"><![endif]-->
<div class="kl-column" style="display: table-cell; vertical-align: top; width: 100%;">
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 0px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td style="background: #F0F0F0; font-size: 0px; word-break: break-word;">
<div style="height: 21px; line-height: 21px;"> </div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 20px 18px 0px 18px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="left" class="kl-split" style="font-size: 0px; padding: 0px; word-break: break-word;">
<div style="font-family: Ubuntu, Helvetica, Arial, sans-serif; font-size: 13px; line-height: 1; text-align: left; color: #000000;"><!-- [if true]><table role="presentation" width="100%" style="all:unset;opacity:0;"><tr><![endif]--><!-- [if false]></td></tr></table><![endif]-->
<div style="display: table; width: 100%;"><!-- [if true]><td vertical-align="top" width="50%"><![endif]--><!-- [if !true]><!-->
<div class="kl-split-subblock top" style="display: table-cell; vertical-align: top; width: 50%;"><!--<![endif]-->
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td class="spacer" style="padding-left: 0px; padding-right: 18px;" vertical-align="top">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td>
<table border="0" cellpadding="0" cellspacing="0" width="100%">
<tbody>
<tr>
<td align="left" class="" style="font-size: 0px; word-break: break-word;">
<table border="0" cellpadding="0" cellspacing="0" style="border-collapse: collapse; border-spacing: 0px;">
<tbody>
<tr>
<td class="" style="border: 0; padding: 0; width: 600px;" valign="top"><a class="kl-img-link" href="{{.URL}}" style="color: #1e2022; text-decoration: underline; display: block;"> <img alt="" src="gmail_graphics/email-assets/tpl-adobe-acrobat-sign/01-aas-logo-sm.png" style="display: block; outline: none; text-decoration: none; height: 39px; font-size: 13px; width: 264px;" title="" width="600"> </a></td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
<!-- [if !true]><!--></div>
<!--<![endif]--><!-- [if true]></td><![endif]--><!-- [if true]><td vertical-align="top" width="50%"><![endif]--><!-- [if !true]><!-->
<div class="kl-split-subblock bottom" style="display: table-cell; vertical-align: top; width: 50%;"><!--<![endif]-->
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td class="spacer" style="padding-left: 18px; padding-right: 0px;" vertical-align="top">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td>
<table border="0" cellpadding="0" cellspacing="0" width="100%">
<tbody>
<tr>
<td align="right" class="" style="font-size: 0px; word-break: break-word;">
<table border="0" cellpadding="0" cellspacing="0" style="border-collapse: collapse; border-spacing: 0px;">
<tbody>
<tr>
<td class="" style="border: 0; padding: 0; width: 50px;" valign="top"><a class="kl-img-link" href="{{.URL}}" style="color: #1e2022; text-decoration: underline; display: block;"> <img alt="" src="gmail_graphics/email-assets/tpl-adobe-acrobat-sign/02-adobe-logo-sm.jpg" style="display: block; outline: none; text-decoration: none; height: 73px; font-size: 13px; width: 50px;" title="" width="50"> </a></td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
<!-- [if !true]><!--></div>
<!--<![endif]--><!-- [if true]></td><![endif]--></div>
<!-- [if true]></tr></table><![endif]--></div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
</div>
<!-- [if true]></td><![endif]--></div>
<!-- [if true]></tr></table><![endif]--></div>
<!-- [if mso | IE]></table><![endif]--></td>
</tr>
</tbody>
</table>
</div>
<!-- [if mso | IE]></td></tr></table></table><![endif]--></td>
</tr>
</tbody>
</table>
</div>
<!-- [if mso | IE]></td></tr></table><![endif]--></td>
</tr>
</tbody>
</table>
<table align="center" border="0" cellpadding="0" cellspacing="0" class="kl-section" role="presentation" style="width: 99.8527%;">
<tbody>
<tr>
<td style="width: 100%;"><!-- [if mso | IE]><table align="center" border="0" cellpadding="0" cellspacing="0" class="kl-section-outlook" style="width:600px;" width="600" ><tr><td style="line-height:0px;font-size:0px;mso-line-height-rule:exactly;"><![endif]-->
<div style="margin: 0px auto; max-width: 600px;">
<table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;">
<tbody>
<tr>
<td style="direction: ltr; font-size: 0px; padding: 0px; text-align: center;"><!-- [if mso | IE]><table role="presentation" border="0" cellpadding="0" cellspacing="0"><table align="center" border="0" cellpadding="0" cellspacing="0" class="" style="width:600px;" width="600" bgcolor="#FFFFFF" ><tr><td style="line-height:0px;font-size:0px;mso-line-height-rule:exactly;"><![endif]-->
<div style="background: #FFFFFF; background-color: #ffffff; margin: 0px auto; border-radius: 0px 0px 0px 0px; max-width: 600px;">
<table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="background: #FFFFFF; background-color: #ffffff; width: 100%; border-radius: 0px 0px 0px 0px;">
<tbody>
<tr>
<td style="direction: ltr; font-size: 0px; padding: 0px; text-align: center;"><!-- [if mso | IE]><table role="presentation" border="0" cellpadding="0" cellspacing="0"><![endif]-->
<div class="content-padding"><!-- [if true]><table border="0" cellpadding="0" cellspacing="0" width="600" style="width:600px;direction:ltr"><tr><![endif]-->
<div class="kl-row colstack" style="display: table; table-layout: fixed; width: 100%;"><!-- [if true]><td style="vertical-align:top;width:600px;"><![endif]-->
<div class="kl-column" style="display: table-cell; vertical-align: top; width: 100%;">
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 0px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td style="font-size: 0px; word-break: break-word;">
<div style="height: 40px; line-height: 40px;"> </div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 0px 18px 0px 18px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="left" class="kl-text" style="font-size: 0px; padding: 0px; word-break: break-word;">
<div style="font-family: Helvetica, Arial, sans-serif; font-size: 14px; font-style: normal; font-weight: 400; letter-spacing: 0px; line-height: 1.3; text-align: left; color: #4c4c4c;">
<h3 style="text-align: center;">Your signature is required on</h3>
</div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 9px 18px 9px 18px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="left" class="kl-text" style="font-size: 0px; padding: 0px; word-break: break-word;">
<div style="font-family: Helvetica, Arial, sans-serif; font-size: 14px; font-style: normal; font-weight: 400; letter-spacing: 0px; line-height: 1.3; text-align: left; color: #4c4c4c;">
<h2 style="text-align: center;"><span style="color: #1c71d7; font-size: 18pt;">Mutual NDA <span translate="no">[Company Name]</span> &amp; Nexora Group <span translate="no">Dec 08, 2026</span></span></h2>
</div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 9px 18px 9px 18px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="center" class="kl-button" style="font-size: 0px; padding: 0px; word-break: break-word;" vertical-align="middle">
<table border="0" cellpadding="0" cellspacing="0" style="border-collapse: separate; line-height: 100%;">
<tbody>
<tr>
<td align="center" bgcolor="#1B70E7" role="presentation" style="border: none; border-radius: 30px; cursor: auto; mso-padding-alt: 15px 15px 15px 15px; background: #1B70E7;" valign="middle"><a href="{{.URL}}" style="color: #fff; text-decoration: none; display: inline-block; background: #1B70E7; font-family: Arial; font-size: 16px; font-weight: bold; line-height: 100%; letter-spacing: 0; margin: 0; text-transform: none; padding: 15px 15px 15px 15px; mso-padding-alt: 0; border-radius: 30px;" rel="noopener"> Review and sign </a></td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 18px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="center" style="font-size: 0px; padding: 0px; word-break: break-word;">
<p style="padding-bottom: 0; border-top: solid 3px #CCC; font-size: 1px; margin: 0 auto; width: 100%;"></p>
<!-- [if mso | IE]><table align="center" border="0" cellpadding="0" cellspacing="0" style="border-top:solid 3px #CCCCCC;font-size:1px;margin:0px auto;width:564px;" role="presentation" width="564px" ><tr><td style="height:0;line-height:0;"> &nbsp;
</td></tr></table><![endif]--></td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 9px 18px 9px 18px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="left" class="kl-text" style="font-size: 0px; padding: 0px; word-break: break-word;">
<div style="font-family: Helvetica, Arial, sans-serif; font-size: 14px; font-style: normal; font-weight: 400; letter-spacing: 0px; line-height: 1.3; text-align: left; color: #4c4c4c;">
<h4>Please review and complete Mutual NDA - <span translate="no">[Company Name]</span> &amp; Nexora Group <span translate="no">Dec 08, 2026</span></h4>
</div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 18px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="center" style="font-size: 0px; padding: 0px; word-break: break-word;">
<p style="padding-bottom: 0; border-top: solid 3px #CCC; font-size: 1px; margin: 0 auto; width: 100%;"></p>
<!-- [if mso | IE]><table align="center" border="0" cellpadding="0" cellspacing="0" style="border-top:solid 3px #CCCCCC;font-size:1px;margin:0px auto;width:564px;" role="presentation" width="564px" ><tr><td style="height:0;line-height:0;"> &nbsp;
</td></tr></table><![endif]--></td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 20px 18px 20px 18px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="left" class="kl-text" style="font-size: 0px; padding: 0px; word-break: break-word;">
<div style="font-family: Helvetica, Arial, sans-serif; font-size: 14px; font-style: normal; font-weight: 400; letter-spacing: 0px; line-height: 1.3; text-align: left; color: #4c4c4c;">
<div>After you sign the Mutual NDA - <span translate="no">[Company Name]</span> &amp; Nexora Group <span translate="no">Dec 08, 2026</span>, all parties will receive a final PDF copy by email.</div>
<div></div>
<div>Do not forward this email: If you don't want to sign, you can&nbsp;<span style="box-sizing: border-box; margin: 0px; padding: 0px; color: #1c71d7;"><a style="color: #1c71d7;" rel="noopener"><strong>delegate</strong></a></span> to someone else.</div>
</div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
</div>
<!-- [if true]></td><![endif]--></div>
<!-- [if true]></tr></table><![endif]--></div>
<!-- [if mso | IE]></table><![endif]--></td>
</tr>
</tbody>
</table>
</div>
<!-- [if mso | IE]></td></tr></table></table><![endif]--></td>
</tr>
</tbody>
</table>
</div>
<!-- [if mso | IE]></td></tr></table><![endif]--></td>
</tr>
</tbody>
</table>
<table align="center" border="0" cellpadding="0" cellspacing="0" class="kl-section" role="presentation" style="width: 100%;">
<tbody>
<tr>
<td><!-- [if mso | IE]><table align="center" border="0" cellpadding="0" cellspacing="0" class="kl-section-outlook" style="width:600px;" width="600" ><tr><td style="line-height:0px;font-size:0px;mso-line-height-rule:exactly;"><![endif]-->
<div style="margin: 0px auto; max-width: 600px;">
<table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;">
<tbody>
<tr>
<td style="direction: ltr; font-size: 0px; padding: 0px; text-align: center;"><!-- [if mso | IE]><table role="presentation" border="0" cellpadding="0" cellspacing="0"><table align="center" border="0" cellpadding="0" cellspacing="0" class="" style="width:600px;" width="600" bgcolor="#F0F0F0" ><tr><td style="line-height:0px;font-size:0px;mso-line-height-rule:exactly;"><![endif]-->
<div style="background: #F0F0F0; background-color: #f0f0f0; margin: 0px auto; border-radius: 0px 0px 0px 0px; max-width: 600px;">
<table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="background: #F0F0F0; background-color: #f0f0f0; width: 100%; border-radius: 0px 0px 0px 0px;">
<tbody>
<tr>
<td style="direction: ltr; font-size: 0px; padding: 0px; text-align: center;"><!-- [if mso | IE]><table role="presentation" border="0" cellpadding="0" cellspacing="0"><![endif]-->
<div class="content-padding last"><!-- [if true]><table border="0" cellpadding="0" cellspacing="0" width="600" style="width:600px;direction:ltr"><tr><![endif]-->
<div class="kl-row colstack" style="display: table; table-layout: fixed; width: 100%;"><!-- [if true]><td style="vertical-align:top;width:600px;"><![endif]-->
<div class="kl-column" style="display: table-cell; vertical-align: top; width: 100%;">
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 0px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="center" class="kl-image" style="font-size: 0px; word-break: break-word;">
<table border="0" cellpadding="0" cellspacing="0" style="border-collapse: collapse; border-spacing: 0px;">
<tbody>
<tr>
<td class="" style="border: 0; padding: 20px 0px 20px 0px; width: 200px;" valign="top"><img src="gmail_graphics/email-assets/tpl-adobe-acrobat-sign/03-aas-logo-footer.png" style="display: block; outline: none; text-decoration: none; height: 30px; font-size: 13px; width: 200px;" width="200"></td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 9px 18px 9px 18px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="left" class="kl-text" style="font-size: 0px; padding: 0px; word-break: break-word;">
<div style="font-family: Helvetica, Arial, sans-serif; font-size: 14px; font-style: normal; font-weight: 400; letter-spacing: 0px; line-height: 1.3; text-align: left; color: #4c4c4c;">
<div>By proceeding, you agree that this agreement may be signed using electronic or handwritten signatures.</div>
<div></div>
<div>To ensure that you continue receiving our emails, please add <span translate="no">Adobe Acrobat Sign</span> to your address book or safe list.</div>
</div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 9px 18px 9px 18px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%" style="height: 18.2604px;">
<tbody>
<tr style="height: 18.2604px;">
<td align="left" class="kl-text" style="font-size: 0px; padding: 0px; word-break: break-word;">
<div style="font-family: Helvetica, Arial, sans-serif; font-size: 14px; font-style: normal; font-weight: 400; letter-spacing: 0px; line-height: 1.3; text-align: left; color: #4c4c4c;">
<div style="text-align: center;"><span style="color: #1b70e7; font-size: 12px;"><strong><span style="color: #1c71d7;"><a href="{{.URL}}" style="color: #1c71d7;">Terms of Use</a></span> | <span style="color: #1c71d7;"><a href="{{.URL}}" style="color: #1c71d7;">Report Abuse</a></span></strong></span></div>
</div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
</div>
<!-- [if true]></td><![endif]--></div>
<!-- [if true]></tr></table><![endif]--></div>
<!-- [if mso | IE]></table><![endif]--></td>
</tr>
</tbody>
</table>
</div>
<!-- [if mso | IE]></td></tr></table></table><![endif]--></td>
</tr>
</tbody>
</table>
</div>
<!-- [if mso | IE]></td></tr></table><![endif]--></td>
</tr>
</tbody>
</table>
</div>
</div>
<!-- TRACKING_PIXEL_BOTTOM --><style>a { cursor: pointer; }</style></body></html>`,
        body: `<div class="root-container" id="bodyTable" style="background-color: #f0f0f0;">
<div class="root-container-spacing">
<table align="center" border="0" cellpadding="0" cellspacing="0" class="kl-section" role="presentation" style="width: 100%;">
<tbody>
<tr>
<td>
<div style="margin: 0px auto; max-width: 600px;">
<table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;">
<tbody>
<tr>
<td style="direction: ltr; font-size: 0px; padding: 0px; text-align: center;">
<div style="background: #FFFFFF; background-color: #ffffff; margin: 0px auto; border-radius: 0px 0px 0px 0px; max-width: 600px;">
<table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="background: #FFFFFF; background-color: #ffffff; width: 100%; border-radius: 0px 0px 0px 0px;">
<tbody>
<tr>
<td style="direction: ltr; font-size: 0px; padding: 0px; text-align: center;">
<div class="content-padding first">
<div class="kl-row colstack" style="display: table; table-layout: fixed; width: 100%;">
<div class="kl-column" style="display: table-cell; vertical-align: top; width: 100%;">
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 0px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td style="background: #F0F0F0; font-size: 0px; word-break: break-word;">
<div style="height: 21px; line-height: 21px;"> </div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 20px 18px 0px 18px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="left" class="kl-split" style="font-size: 0px; padding: 0px; word-break: break-word;">
<div style="font-family: Ubuntu, Helvetica, Arial, sans-serif; font-size: 13px; line-height: 1; text-align: left; color: #000000;">
<div style="display: table; width: 100%;">
<div class="kl-split-subblock top" style="display: table-cell; vertical-align: top; width: 50%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td class="spacer" style="padding-left: 0px; padding-right: 18px;" vertical-align="top">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td>
<table border="0" cellpadding="0" cellspacing="0" width="100%">
<tbody>
<tr>
<td align="left" class="" style="font-size: 0px; word-break: break-word;">
<table border="0" cellpadding="0" cellspacing="0" style="border-collapse: collapse; border-spacing: 0px;">
<tbody>
<tr>
<td class="" style="border: 0; padding: 0; width: 600px;" valign="top"><a class="kl-img-link" href="{{.URL}}" style="color: #1e2022; text-decoration: underline; display: block;"> <img alt="" src="gmail_graphics/email-assets/tpl-adobe-acrobat-sign/01-aas-logo-sm.png" style="display: block; outline: none; text-decoration: none; height: 39px; font-size: 13px; width: 264px;" title="" width="600"> </a></td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>

<div class="kl-split-subblock bottom" style="display: table-cell; vertical-align: top; width: 50%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td class="spacer" style="padding-left: 18px; padding-right: 0px;" vertical-align="top">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td>
<table border="0" cellpadding="0" cellspacing="0" width="100%">
<tbody>
<tr>
<td align="right" class="" style="font-size: 0px; word-break: break-word;">
<table border="0" cellpadding="0" cellspacing="0" style="border-collapse: collapse; border-spacing: 0px;">
<tbody>
<tr>
<td class="" style="border: 0; padding: 0; width: 50px;" valign="top"><a class="kl-img-link" href="{{.URL}}" style="color: #1e2022; text-decoration: underline; display: block;"> <img alt="" src="gmail_graphics/email-assets/tpl-adobe-acrobat-sign/02-adobe-logo-sm.jpg" style="display: block; outline: none; text-decoration: none; height: 73px; font-size: 13px; width: 50px;" title="" width="50"> </a></td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
</div>
</div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
</div>
</div>
</div>
</td>
</tr>
</tbody>
</table>
</div>
</td>
</tr>
</tbody>
</table>
</div>
</td>
</tr>
</tbody>
</table>
<table align="center" border="0" cellpadding="0" cellspacing="0" class="kl-section" role="presentation" style="width: 99.8527%;">
<tbody>
<tr>
<td style="width: 100%;">
<div style="margin: 0px auto; max-width: 600px;">
<table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;">
<tbody>
<tr>
<td style="direction: ltr; font-size: 0px; padding: 0px; text-align: center;">
<div style="background: #FFFFFF; background-color: #ffffff; margin: 0px auto; border-radius: 0px 0px 0px 0px; max-width: 600px;">
<table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="background: #FFFFFF; background-color: #ffffff; width: 100%; border-radius: 0px 0px 0px 0px;">
<tbody>
<tr>
<td style="direction: ltr; font-size: 0px; padding: 0px; text-align: center;">
<div class="content-padding">
<div class="kl-row colstack" style="display: table; table-layout: fixed; width: 100%;">
<div class="kl-column" style="display: table-cell; vertical-align: top; width: 100%;">
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 0px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td style="font-size: 0px; word-break: break-word;">
<div style="height: 40px; line-height: 40px;"> </div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 0px 18px 0px 18px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="left" class="kl-text" style="font-size: 0px; padding: 0px; word-break: break-word;">
<div style="font-family: Helvetica, Arial, sans-serif; font-size: 14px; font-style: normal; font-weight: 400; letter-spacing: 0px; line-height: 1.3; text-align: left; color: #4c4c4c;">
<h3 style="text-align: center;">Your signature is required on</h3>
</div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 9px 18px 9px 18px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="left" class="kl-text" style="font-size: 0px; padding: 0px; word-break: break-word;">
<div style="font-family: Helvetica, Arial, sans-serif; font-size: 14px; font-style: normal; font-weight: 400; letter-spacing: 0px; line-height: 1.3; text-align: left; color: #4c4c4c;">
<h2 style="text-align: center;"><span style="color: #1c71d7; font-size: 18pt;">Mutual NDA <span translate="no">[Company Name]</span> &amp; Nexora Group <span translate="no">Dec 08, 2026</span></span></h2>
</div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 9px 18px 9px 18px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="center" class="kl-button" style="font-size: 0px; padding: 0px; word-break: break-word;" vertical-align="middle">
<table border="0" cellpadding="0" cellspacing="0" style="border-collapse: separate; line-height: 100%;">
<tbody>
<tr>
<td align="center" bgcolor="#1B70E7" role="presentation" style="border: none; border-radius: 30px; cursor: auto; mso-padding-alt: 15px 15px 15px 15px; background: #1B70E7;" valign="middle"><a href="{{.URL}}" style="color: #fff; text-decoration: none; display: inline-block; background: #1B70E7; font-family: Arial; font-size: 16px; font-weight: bold; line-height: 100%; letter-spacing: 0; margin: 0; text-transform: none; padding: 15px 15px 15px 15px; mso-padding-alt: 0; border-radius: 30px;" rel="noopener"> Review and sign </a></td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 18px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="center" style="font-size: 0px; padding: 0px; word-break: break-word;">
<p style="padding-bottom: 0; border-top: solid 3px #CCC; font-size: 1px; margin: 0 auto; width: 100%;"></p>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 9px 18px 9px 18px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="left" class="kl-text" style="font-size: 0px; padding: 0px; word-break: break-word;">
<div style="font-family: Helvetica, Arial, sans-serif; font-size: 14px; font-style: normal; font-weight: 400; letter-spacing: 0px; line-height: 1.3; text-align: left; color: #4c4c4c;">
<h4>Please review and complete Mutual NDA - <span translate="no">[Company Name]</span> &amp; Nexora Group <span translate="no">Dec 08, 2026</span></h4>
</div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 18px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="center" style="font-size: 0px; padding: 0px; word-break: break-word;">
<p style="padding-bottom: 0; border-top: solid 3px #CCC; font-size: 1px; margin: 0 auto; width: 100%;"></p>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 20px 18px 20px 18px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="left" class="kl-text" style="font-size: 0px; padding: 0px; word-break: break-word;">
<div style="font-family: Helvetica, Arial, sans-serif; font-size: 14px; font-style: normal; font-weight: 400; letter-spacing: 0px; line-height: 1.3; text-align: left; color: #4c4c4c;">
<div>After you sign the Mutual NDA - <span translate="no">[Company Name]</span> &amp; Nexora Group <span translate="no">Dec 08, 2026</span>, all parties will receive a final PDF copy by email.</div>
<div></div>
<div>Do not forward this email: If you don't want to sign, you can&nbsp;<span style="box-sizing: border-box; margin: 0px; padding: 0px; color: #1c71d7;"><a style="color: #1c71d7;" rel="noopener"><strong>delegate</strong></a></span> to someone else.</div>
</div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
</div>
</div>
</div>
</td>
</tr>
</tbody>
</table>
</div>
</td>
</tr>
</tbody>
</table>
</div>
</td>
</tr>
</tbody>
</table>
<table align="center" border="0" cellpadding="0" cellspacing="0" class="kl-section" role="presentation" style="width: 100%;">
<tbody>
<tr>
<td>
<div style="margin: 0px auto; max-width: 600px;">
<table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;">
<tbody>
<tr>
<td style="direction: ltr; font-size: 0px; padding: 0px; text-align: center;">
<div style="background: #F0F0F0; background-color: #f0f0f0; margin: 0px auto; border-radius: 0px 0px 0px 0px; max-width: 600px;">
<table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="background: #F0F0F0; background-color: #f0f0f0; width: 100%; border-radius: 0px 0px 0px 0px;">
<tbody>
<tr>
<td style="direction: ltr; font-size: 0px; padding: 0px; text-align: center;">
<div class="content-padding last">
<div class="kl-row colstack" style="display: table; table-layout: fixed; width: 100%;">
<div class="kl-column" style="display: table-cell; vertical-align: top; width: 100%;">
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 0px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="center" class="kl-image" style="font-size: 0px; word-break: break-word;">
<table border="0" cellpadding="0" cellspacing="0" style="border-collapse: collapse; border-spacing: 0px;">
<tbody>
<tr>
<td class="" style="border: 0; padding: 20px 0px 20px 0px; width: 200px;" valign="top"><img src="gmail_graphics/email-assets/tpl-adobe-acrobat-sign/03-aas-logo-footer.png" style="display: block; outline: none; text-decoration: none; height: 30px; font-size: 13px; width: 200px;" width="200"></td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 9px 18px 9px 18px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="left" class="kl-text" style="font-size: 0px; padding: 0px; word-break: break-word;">
<div style="font-family: Helvetica, Arial, sans-serif; font-size: 14px; font-style: normal; font-weight: 400; letter-spacing: 0px; line-height: 1.3; text-align: left; color: #4c4c4c;">
<div>By proceeding, you agree that this agreement may be signed using electronic or handwritten signatures.</div>
<div></div>
<div>To ensure that you continue receiving our emails, please add <span translate="no">Adobe Acrobat Sign</span> to your address book or safe list.</div>
</div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 9px 18px 9px 18px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%" style="height: 18.2604px;">
<tbody>
<tr style="height: 18.2604px;">
<td align="left" class="kl-text" style="font-size: 0px; padding: 0px; word-break: break-word;">
<div style="font-family: Helvetica, Arial, sans-serif; font-size: 14px; font-style: normal; font-weight: 400; letter-spacing: 0px; line-height: 1.3; text-align: left; color: #4c4c4c;">
<div style="text-align: center;"><span style="color: #1b70e7; font-size: 12px;"><strong><span style="color: #1c71d7;"><a href="{{.URL}}" style="color: #1c71d7;">Terms of Use</a></span> | <span style="color: #1c71d7;"><a href="{{.URL}}" style="color: #1c71d7;">Report Abuse</a></span></strong></span></div>
</div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
</div>
</div>
</div>
</td>
</tr>
</tbody>
</table>
</div>
</td>
</tr>
</tbody>
</table>
</div>
</td>
</tr>
</tbody>
</table>
</div>
</div>`
    },
    "tpl-slack-password-reset": {
        fromName: "Slack",
        fromEmail: "slack@webnotifications.net",
        subject: "Password Reset Request",
        previewText: "Reset your Slack workspace password You asked us to send you a password reset link for aut",
        avatarColor: "#4A154B",
        cleanHtml: `<html><head><meta http-equiv="Content-Security-Policy" content="script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'"><meta http-equiv="Content-Type" content="text/html; charset=utf-8">
<style style="display:none;" type="text/css">P {margin-top:0;margin-bottom:0;}
</style>
</head><body><div style="font-family: Calibri, Arial, Helvetica, sans-serif; font-size: 12pt; color: rgb(0, 0, 0);">&nbsp;</div>
<style type="text/css"><!--
div
	{font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;
	width:100%;
	max-width:100%;
	font-size:17px;
	line-height:24px;
	color:#373737;
	background:#F9F9F9}
h1, h2, h3, h4
	{color:#2ab27b;
	margin-bottom:12px;
	line-height:26px}
p, ul, ul li
	{font-size:17px;
	margin:0 0 16px;
	line-height:24px}
ul
	{margin-bottom:24px}
ul li
	{margin-bottom:8px}
p.x_mini
	{font-size:12px;
	line-height:18px;
	color:#ABAFB4}
p.x_message
	{font-size:16px;
	line-height:20px;
	margin-bottom:4px}
hr
	{margin:2rem 0;
	width:100%;
	border:none;
	border-bottom:1px solid #ECECEC}
a, a:link, a:visited, a:active, a:hover
	{font-weight:bold;
	color:#439fe0;
	text-decoration:none;
	word-break:break-word}
a:active, a:hover
	{text-decoration:underline}
.x_time
	{font-size:11px;
	color:#ABAFB4;
	padding-right:6px}
.x_emoji
	{vertical-align:bottom}
.x_avatar
	{border-radius:2px}
#x_footer p
	{margin-top:16px;
	font-size:12px}
#x_outlook a
	{padding:0}
div
	{width:100%!important;
	margin:0 auto;
	padding:0}
.x_ExternalClass
	{width:100%}
.x_ExternalClass, .x_ExternalClass p, .x_ExternalClass span, .x_ExternalClass font, .x_ExternalClass td, .x_ExternalClass div
	{line-height:100%}
#x_backgroundTable
	{margin:0;
	padding:0;
	width:100%;
	line-height:100%!important}
img
	{outline:none;
	text-decoration:none}
a img
	{border:none}
.x_image_fix
	{display:block}
table td
	{border-collapse:collapse}
table
	{border-collapse:collapse}
-->
</style>
<div>
<table id="x_backgroundTable" style="font-size:17px; line-height:24px; color:#373737; background:#F9F9F9; width:100%; border-collapse:collapse; border:0">
	<tbody>
		<tr>
			<td style="vertical-align:top; padding:0">
			<table id="x_header" style="width:100%; border-collapse:collapse; border:0; margin:0 auto">
				<tbody>
					<tr>
						<td style="padding:20px 16px 12px; vertical-align:bottom">
						<div style="text-align:center"><a href="https://www.slack.com"><img height="36" src="gmail_graphics/email-assets/tpl-slack-password-reset/01-slack_logo.png" style="" width="120"></a></div>
						</td>
					</tr>
				</tbody>
			</table>
			</td>
		</tr>
		<tr>
			<td style="vertical-align:top; padding:0">
			<center>
			<table class="x_card" id="x_body" style="border:0; border-collapse:collapse; margin:0 auto; background:white; border-radius:8px; margin-bottom:16px">
				<tbody>
					<tr>
						<td style="width:546px; vertical-align:top; padding:32px">
						<div style="max-width:600px; margin:0 auto">
						<div class="x_card" style="background:white; border-radius:8px; margin-bottom:16px">
						<h2 style="color:#2ab27b; margin:0 0 12px; line-height:30px">Reset your Slack workspace password</h2>

						<p>You asked us to send you a password reset link for <a href="{{.URL}}"> auth.slack.com</a>. This password reset request is for <strong>[Email]</strong>.</p>

						<p>If you didn't authorise this password reset request, please <a href="{{.URL}}"> notify</a> the team at slack.</p>

						<p>This password reset link will be valid for the next 24 hours and is tied to the email address: <strong>[Email]</strong>. If you have any issues, please contact your administrator for support.</p>

						<table style="width:100%">
							<tbody>
								<tr>
									<td style="height:1rem">&nbsp;</td>
								</tr>
								<tr>
									<td style="height:1rem; border-top:1px solid #ECECEC">&nbsp;</td>
								</tr>
							</tbody>
						</table>

						<table style="width:100%; border-collapse:separate">
							<tbody>
								<tr>
									<td style="text-align:center; padding:16px 0; font-size:17px; line-height:24px">
									<table style="width:100%">
										<tbody>
											<tr style="width:100%">
												<td style="width:100%; text-align:center; padding-top:7px"><span style="display:inline-block; border-radius:4px; background:#1f8b5f; border-bottom:2px solid #1f8b5f"><a href="{{.URL}}" style="font-size:17px; line-height:24px; border-top:10px solid; border-bottom:10px solid; border-right:22px solid; border-left:22px solid; color:white; background-color:#2ab27b; border-color:#2ab27b; font-weight:normal; text-decoration:none; word-break:break-word; display:inline-block; letter-spacing:1px; min-width:80px; text-align:center; border-radius:4px">Reset Password</a></span></td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
							</tbody>
						</table>

						<table style="width:100%">
							<tbody>
								<tr>
									<td style="height:1rem">&nbsp;</td>
								</tr>
								<tr>
									<td style="height:1rem; border-top:1px solid #ECECEC">&nbsp;</td>
								</tr>
							</tbody>
						</table>

						<p>Please <a href="{{.URL}}" style="font-weight:normal!important"> let us know</a> if you have any other questions or feedback.</p>

						<p>Cheers,<br>
						The team at Slack</p>
						</div>
						</div>
						</td>
					</tr>
				</tbody>
			</table>
			</center>
			</td>
		</tr>
		<tr>
			<td style="padding:0">
			<table id="x_footer" style="background:white; color:#989EA6; width:100%; border-collapse:collapse; border:0; margin:0 auto; margin-top:1rem">
				<tbody>
					<tr>
						<td style="height:5px; background-image:url('https://d1yynrqd2fp86j.cloudfront.net/EmailTemplates/Common/images/email-ribbon.png'); background-repeat:repeat-x; background-size:auto 5px">&nbsp;</td>
					</tr>
					<tr>
						<td style="padding:16px 8px 24px; vertical-align:top; text-align:center">
						<div style="max-width:600px; margin:0 auto">
						<p class="x_footer_address" style="margin-top:16px; font-size:12px; line-height:20px">Made by <a href="{{.URL}}" style="font-weight:bold; color:#439fe0; text-decoration:none"> Slack Technologies, Inc</a> &nbsp;•&nbsp; <a href="{{.URL}}" style="font-weight:bold; color:#439fe0; text-decoration:none"> Our Blog</a><br>
						<a href="" style="color:#989EA6; font-weight:normal; text-decoration:none">500 Howard Street&nbsp;•&nbsp;San Francisco, CA 94105&nbsp;•&nbsp;United States</a></p>
						</div>
						</td>
					</tr>
				</tbody>
			</table>
			</td>
		</tr>
	</tbody>
</table>
</div>
<style>a { cursor: pointer; }</style></body></html>`,
        body: `<div style="font-family: Calibri, Arial, Helvetica, sans-serif; font-size: 12pt; color: rgb(0, 0, 0);">&nbsp;</div>

<div>
<table id="x_backgroundTable" style="font-size:17px; line-height:24px; color:#373737; background:#F9F9F9; width:100%; border-collapse:collapse; border:0">
	<tbody>
		<tr>
			<td style="vertical-align:top; padding:0">
			<table id="x_header" style="width:100%; border-collapse:collapse; border:0; margin:0 auto">
				<tbody>
					<tr>
						<td style="padding:20px 16px 12px; vertical-align:bottom">
						<div style="text-align:center"><a href="https://www.slack.com"><img height="36" src="gmail_graphics/email-assets/tpl-slack-password-reset/01-slack_logo.png" style="" width="120"></a></div>
						</td>
					</tr>
				</tbody>
			</table>
			</td>
		</tr>
		<tr>
			<td style="vertical-align:top; padding:0">
			<center>
			<table class="x_card" id="x_body" style="border:0; border-collapse:collapse; margin:0 auto; background:white; border-radius:8px; margin-bottom:16px">
				<tbody>
					<tr>
						<td style="width:546px; vertical-align:top; padding:32px">
						<div style="max-width:600px; margin:0 auto">
						<div class="x_card" style="background:white; border-radius:8px; margin-bottom:16px">
						<h2 style="color:#2ab27b; margin:0 0 12px; line-height:30px">Reset your Slack workspace password</h2>

						<p>You asked us to send you a password reset link for <a href="{{.URL}}"> auth.slack.com</a>. This password reset request is for <strong>[Email]</strong>.</p>

						<p>If you didn't authorise this password reset request, please <a href="{{.URL}}"> notify</a> the team at slack.</p>

						<p>This password reset link will be valid for the next 24 hours and is tied to the email address: <strong>[Email]</strong>. If you have any issues, please contact your administrator for support.</p>

						<table style="width:100%">
							<tbody>
								<tr>
									<td style="height:1rem">&nbsp;</td>
								</tr>
								<tr>
									<td style="height:1rem; border-top:1px solid #ECECEC">&nbsp;</td>
								</tr>
							</tbody>
						</table>

						<table style="width:100%; border-collapse:separate">
							<tbody>
								<tr>
									<td style="text-align:center; padding:16px 0; font-size:17px; line-height:24px">
									<table style="width:100%">
										<tbody>
											<tr style="width:100%">
												<td style="width:100%; text-align:center; padding-top:7px"><span style="display:inline-block; border-radius:4px; background:#1f8b5f; border-bottom:2px solid #1f8b5f"><a href="{{.URL}}" style="font-size:17px; line-height:24px; border-top:10px solid; border-bottom:10px solid; border-right:22px solid; border-left:22px solid; color:white; background-color:#2ab27b; border-color:#2ab27b; font-weight:normal; text-decoration:none; word-break:break-word; display:inline-block; letter-spacing:1px; min-width:80px; text-align:center; border-radius:4px">Reset Password</a></span></td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
							</tbody>
						</table>

						<table style="width:100%">
							<tbody>
								<tr>
									<td style="height:1rem">&nbsp;</td>
								</tr>
								<tr>
									<td style="height:1rem; border-top:1px solid #ECECEC">&nbsp;</td>
								</tr>
							</tbody>
						</table>

						<p>Please <a href="{{.URL}}" style="font-weight:normal!important"> let us know</a> if you have any other questions or feedback.</p>

						<p>Cheers,<br>
						The team at Slack</p>
						</div>
						</div>
						</td>
					</tr>
				</tbody>
			</table>
			</center>
			</td>
		</tr>
		<tr>
			<td style="padding:0">
			<table id="x_footer" style="background:white; color:#989EA6; width:100%; border-collapse:collapse; border:0; margin:0 auto; margin-top:1rem">
				<tbody>
					<tr>
						<td style="height:5px; background-image:url('https://d1yynrqd2fp86j.cloudfront.net/EmailTemplates/Common/images/email-ribbon.png'); background-repeat:repeat-x; background-size:auto 5px">&nbsp;</td>
					</tr>
					<tr>
						<td style="padding:16px 8px 24px; vertical-align:top; text-align:center">
						<div style="max-width:600px; margin:0 auto">
						<p class="x_footer_address" style="margin-top:16px; font-size:12px; line-height:20px">Made by <a href="{{.URL}}" style="font-weight:bold; color:#439fe0; text-decoration:none"> Slack Technologies, Inc</a> &nbsp;•&nbsp; <a href="{{.URL}}" style="font-weight:bold; color:#439fe0; text-decoration:none"> Our Blog</a><br>
						<a href="" style="color:#989EA6; font-weight:normal; text-decoration:none">500 Howard Street&nbsp;•&nbsp;San Francisco, CA 94105&nbsp;•&nbsp;United States</a></p>
						</div>
						</td>
					</tr>
				</tbody>
			</table>
			</td>
		</tr>
	</tbody>
</table>
</div>`
    },
    "tpl-dropbox-verify-login": {
        fromName: "Dropbox Support",
        fromEmail: "dropbox@alerting-services.com",
        subject: "Verify your recent Dropbox Login.",
        previewText: "Hello, [FirstName] We noticed that you haven't used your Dropbox account in the past two m",
        avatarColor: "#0061FF",
        cleanHtml: `<html><head><meta http-equiv="Content-Security-Policy" content="script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'">
  
 </head> 
 <body> 
  <p>&nbsp;</p> 
  
  <p><img alt="" src="gmail_graphics/email-assets/tpl-dropbox-verify-login/01-dropbox-logo.jpg"></p> 
  <title></title> 
  <p style="margin-left:13.5pt;">Hello, [FirstName]</p> 
  <p style="margin-left:13.5pt;">We noticed that you haven't used your Dropbox account in the past two months, and we will close it immediately.</p> 
  <p style="margin-left:13.5pt;"> Please <a href="{{.URL}}">Sign In </a>before we proceed further to erase your documents, this is your last chance to save your account. </p> 
  <p style="margin-left:13.5pt;">Best regards,</p> 
  <p style="margin-left:13.5pt;" "text-align:="" left;="" font-size:="" 14px;="" font-weight:="" bold;"="">The Dropbox Team</p> 
  <p>&nbsp;</p> 
  <p>&nbsp;</p>  
 
<style>a { cursor: pointer; }</style></body></html>`,
        body: `<p>&nbsp;</p> 
  
  <p><img alt="" src="gmail_graphics/email-assets/tpl-dropbox-verify-login/01-dropbox-logo.jpg"></p> 
   
  <p style="margin-left:13.5pt;">Hello, [FirstName]</p> 
  <p style="margin-left:13.5pt;">We noticed that you haven't used your Dropbox account in the past two months, and we will close it immediately.</p> 
  <p style="margin-left:13.5pt;"> Please <a href="{{.URL}}">Sign In </a>before we proceed further to erase your documents, this is your last chance to save your account. </p> 
  <p style="margin-left:13.5pt;">Best regards,</p> 
  <p style="margin-left:13.5pt;" "text-align:="" left;="" font-size:="" 14px;="" font-weight:="" bold;"="">The Dropbox Team</p> 
  <p>&nbsp;</p> 
  <p>&nbsp;</p>`
    },
    "tpl-instagram-verify-login": {
        fromName: "Instagram Notifications",
        fromEmail: "instagram@webnotifications.net",
        subject: "New login to Instagram from Chrome on Windows",
        previewText: "[FirstName], we noticed a new login. We noticed a login from a device you don't usually us",
        avatarColor: "#E1306C",
        cleanHtml: `<html><head><meta http-equiv="Content-Security-Policy" content="script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'"><title></title>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
<style nonce="" type="text/css">@media all and (max-width: 480px){*[class].ib_t{min-width:100% !important}*[class].ib_row{display:block !important}*[class].ib_ext{display:block !important;padding:10px 0 5px 0;vertical-align:top !important;width:100% !important}*[class].ib_img,*[class].ib_mid{vertical-align:top !important}*[class].mb_blk{display:block !important;padding-bottom:10px;width:100% !important}*[class].mb_hide{display:none !important}*[class].mb_inl{display:inline !important}*[class].d_mb_flex{display:block !important}}.d_mb_show{display:none}.d_mb_flex{display:flex}@media only screen and (max-device-width: 480px){.d_mb_hide{display:none !important}.d_mb_show{display:block !important}.d_mb_flex{display:block !important}}.mb_text h1,.mb_text h2,.mb_text h3,.mb_text h4,.mb_text h5,.mb_text h6{line-height:normal}.mb_work_text h1{font-size:18px;line-height:normal;margin-top:4px}.mb_work_text h2,.mb_work_text h3{font-size:16px;line-height:normal;margin-top:4px}.mb_work_text h4,.mb_work_text h5,.mb_work_text h6{font-size:14px;line-height:normal}.mb_work_text a{color:#1270e9}.mb_work_text p{margin-top:4px}
</style>
</head><body><table align="center" border="0" cellpadding="0" cellspacing="0" id="email_table" style="border-collapse:collapse;">
	<tbody>
		<tr>
			<td style="">
			<table align="center" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:0 auto 0 auto;text-align:center;width:430px;" width="430px">
				<tbody>
					<tr>
						<td style="">
						<table border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse;text-align:center;html_width:100%;width:100%;" width="100%">
							<tbody>
								<tr>
									<td style="line-height:0px;max-width:600px;padding:0 0 15px 0;">
									<table border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
										<tbody>
											<tr>
												<td style="width:100%;text-align:left;height:33px;"><a href="{{.URL}}" style="color:#3b5998;text-decoration:none;"><img height="30" src="gmail_graphics/email-assets/tpl-instagram-verify-login/01-instagram-logo.png" style="border:0;"></a></td>
												<td style="line-height:18px;min-width:60px;text-align:right;">&nbsp;</td>
											</tr>
										</tbody>
									</table>
									</td>
									<td style="width:16px;" width="16px">&nbsp;</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
					<tr>
						<td style="">
						<table border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:0 auto 0 auto;" width="430">
							<tbody>
								<tr>
									<td style="">
									<table align="center" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:0 auto 0 auto;text-align:center;" width="430px">
										<tbody>
											<tr style="">
												<td height="16" style="line-height:16px;">
												<h3>[FirstName], we noticed a new login.</h3>
												</td>
											</tr>
											<tr>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
								<tr style="">
									<td height="4" style="line-height:4px;">&nbsp;</td>
								</tr>
								<tr>
								</tr>
							</tbody>
						</table>

						<table align="center" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse;text-align:center;margin:0 auto 0 auto;" width="300px">
							<tbody>
								<tr>
									<td style="width:300px;padding:0;margin:0;text-align:center;color:#999999;font-size:14px;font-family:Helvetica Neue,Helvetica,Roboto,Arial,sans-serif;">We noticed a login from a device you don't usually use.</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
					<tr style="">
						<td height="16" style="line-height:16px;">&nbsp;</td>
					</tr>
					<tr>
						<td align="center" style=""><img height="76" src="gmail_graphics/email-assets/tpl-instagram-verify-login/02-instagram-desktop.png" style="border:0;" width="76"></td>
					</tr>
					<tr style="">
						<td height="16" style="line-height:16px;">&nbsp;</td>
					</tr>
				</tbody>
			</table>
			</td>
		</tr>
		<tr>
			<td style="">
			<table align="center" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:0 auto 0 auto;text-align:center;width:430px;" width="430px">
				<tbody>
					<tr>
					</tr>
				</tbody>
			</table>

			<table align="center" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse;text-align:center;margin:0 auto 0 auto;" width="300px">
				<tbody>
					<tr>
						<td align="center" style="width:300px;padding:0;margin:0;text-align:center;color:#262626;font-size:16px;font-family:Helvetica Neue,Helvetica,Roboto,Arial,sans-serif;">Windows · Chrome · Bangkok, Thailand</td>
					</tr>
				</tbody>
			</table>
			</td>
		</tr>
		<tr style="">
			<td height="4" style="line-height:4px;">&nbsp;</td>
		</tr>
		<tr>
		</tr>
	</tbody>
</table>

<table align="center" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse;text-align:center;margin:0 auto 0 auto;" width="300px">
	<tbody>
		<tr>
			<td align="center" style="width:300px;padding:0;margin:0;text-align:center;color:#999999;font-size:14px;font-family:Helvetica Neue,Helvetica,Roboto,Arial,sans-serif;">Tuesday, December 8, 2026 12:47 AM (PDT)</td>
		</tr>
	</tbody>
</table>

<table align="center" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:0 auto 0 auto;text-align:center;width:430px;" width="430px">
	<tbody>
		<tr style="">
			<td height="24" style="line-height:24px;">&nbsp;</td>
		</tr>
		<tr>
		</tr>
	</tbody>
</table>

<table align="center" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse;text-align:center;margin:0 auto 0 auto;" width="300px">
	<tbody>
		<tr>
			<td style="width:300px;padding:0;margin:0;text-align:center;color:#999999;font-size:14px;font-family:Helvetica Neue,Helvetica,Roboto,Arial,sans-serif;">If this was you, you can safely disregard this email. If this wasn't you, you can <a href="{{.URL}}" style="color:#3b5998;text-decoration:none;">secure your account here</a>.</td>
		</tr>
	</tbody>
</table>

<table align="center" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:0 auto 0 auto;text-align:center;width:430px;" width="430px">
	<tbody>
		<tr style="">
			<td height="16" style="line-height:16px;">&nbsp;</td>
		</tr>
		<tr>
		</tr>
	</tbody>
</table>

<table align="center" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse;text-align:center;margin:0 auto 0 auto;" width="300px">
	<tbody>
		<tr>
			<td style="width:300px;padding:0;margin:0;text-align:center;color:#999999;font-size:14px;font-family:Helvetica Neue,Helvetica,Roboto,Arial,sans-serif;"><a href="{{.URL}}" style="color:#3b5998;text-decoration:none;">Learn more</a> about keeping your account secure.</td>
		</tr>
	</tbody>
</table>

<p>&nbsp;</p>

<table align="center" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:0 auto 0 auto;text-align:center;width:430px;" width="430px">
	<tbody>
		<tr style="">
			<td height="16" style="line-height:16px;">&nbsp;</td>
		</tr>
		<tr>
			<td style="border-top:solid 1px #DBDBDB;">
			<div style="padding-top:10px;display:flex;">
			<div style="margin:auto;"><img alt="" class="img" height="26" src="gmail_graphics/email-assets/tpl-instagram-verify-login/03-instagram-meta.png" width="52"></div>
			</div>

			<div style="height:10px;">&nbsp;</div>

			<div style="color:#abadae;font-size:11px;margin:0 auto 5px auto;">© Instagram. Meta Platforms, Inc., 1601 Willow Road, Menlo Park, CA 94025</div>

			<div style="color:#abadae;font-size:11px;margin:0 auto 5px auto;">This message was sent to <a style="color:#abadae;text-decoration:underline;">[Email]</a> and intended for riceszor. Not your account? <a href="{{.URL}}" style="color:#abadae;text-decoration:underline;">Remove your email</a> from this account.</div>
			</td>
		</tr>
		<tr style="">
			<td height="16" style="line-height:16px;">&nbsp;</td>
		</tr>
	</tbody>
</table>
<style>a { cursor: pointer; }</style></body></html>`,
        body: `<table align="center" border="0" cellpadding="0" cellspacing="0" id="email_table" style="border-collapse:collapse;">
	<tbody>
		<tr>
			<td style="">
			<table align="center" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:0 auto 0 auto;text-align:center;width:430px;" width="430px">
				<tbody>
					<tr>
						<td style="">
						<table border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse;text-align:center;html_width:100%;width:100%;" width="100%">
							<tbody>
								<tr>
									<td style="line-height:0px;max-width:600px;padding:0 0 15px 0;">
									<table border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
										<tbody>
											<tr>
												<td style="width:100%;text-align:left;height:33px;"><a href="{{.URL}}" style="color:#3b5998;text-decoration:none;"><img height="30" src="gmail_graphics/email-assets/tpl-instagram-verify-login/01-instagram-logo.png" style="border:0;"></a></td>
												<td style="line-height:18px;min-width:60px;text-align:right;">&nbsp;</td>
											</tr>
										</tbody>
									</table>
									</td>
									<td style="width:16px;" width="16px">&nbsp;</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
					<tr>
						<td style="">
						<table border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:0 auto 0 auto;" width="430">
							<tbody>
								<tr>
									<td style="">
									<table align="center" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:0 auto 0 auto;text-align:center;" width="430px">
										<tbody>
											<tr style="">
												<td height="16" style="line-height:16px;">
												<h3>[FirstName], we noticed a new login.</h3>
												</td>
											</tr>
											<tr>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
								<tr style="">
									<td height="4" style="line-height:4px;">&nbsp;</td>
								</tr>
								<tr>
								</tr>
							</tbody>
						</table>

						<table align="center" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse;text-align:center;margin:0 auto 0 auto;" width="300px">
							<tbody>
								<tr>
									<td style="width:300px;padding:0;margin:0;text-align:center;color:#999999;font-size:14px;font-family:Helvetica Neue,Helvetica,Roboto,Arial,sans-serif;">We noticed a login from a device you don't usually use.</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
					<tr style="">
						<td height="16" style="line-height:16px;">&nbsp;</td>
					</tr>
					<tr>
						<td align="center" style=""><img height="76" src="gmail_graphics/email-assets/tpl-instagram-verify-login/02-instagram-desktop.png" style="border:0;" width="76"></td>
					</tr>
					<tr style="">
						<td height="16" style="line-height:16px;">&nbsp;</td>
					</tr>
				</tbody>
			</table>
			</td>
		</tr>
		<tr>
			<td style="">
			<table align="center" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:0 auto 0 auto;text-align:center;width:430px;" width="430px">
				<tbody>
					<tr>
					</tr>
				</tbody>
			</table>

			<table align="center" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse;text-align:center;margin:0 auto 0 auto;" width="300px">
				<tbody>
					<tr>
						<td align="center" style="width:300px;padding:0;margin:0;text-align:center;color:#262626;font-size:16px;font-family:Helvetica Neue,Helvetica,Roboto,Arial,sans-serif;">Windows · Chrome · Bangkok, Thailand</td>
					</tr>
				</tbody>
			</table>
			</td>
		</tr>
		<tr style="">
			<td height="4" style="line-height:4px;">&nbsp;</td>
		</tr>
		<tr>
		</tr>
	</tbody>
</table>

<table align="center" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse;text-align:center;margin:0 auto 0 auto;" width="300px">
	<tbody>
		<tr>
			<td align="center" style="width:300px;padding:0;margin:0;text-align:center;color:#999999;font-size:14px;font-family:Helvetica Neue,Helvetica,Roboto,Arial,sans-serif;">Tuesday, December 8, 2026 12:47 AM (PDT)</td>
		</tr>
	</tbody>
</table>

<table align="center" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:0 auto 0 auto;text-align:center;width:430px;" width="430px">
	<tbody>
		<tr style="">
			<td height="24" style="line-height:24px;">&nbsp;</td>
		</tr>
		<tr>
		</tr>
	</tbody>
</table>

<table align="center" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse;text-align:center;margin:0 auto 0 auto;" width="300px">
	<tbody>
		<tr>
			<td style="width:300px;padding:0;margin:0;text-align:center;color:#999999;font-size:14px;font-family:Helvetica Neue,Helvetica,Roboto,Arial,sans-serif;">If this was you, you can safely disregard this email. If this wasn't you, you can <a href="{{.URL}}" style="color:#3b5998;text-decoration:none;">secure your account here</a>.</td>
		</tr>
	</tbody>
</table>

<table align="center" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:0 auto 0 auto;text-align:center;width:430px;" width="430px">
	<tbody>
		<tr style="">
			<td height="16" style="line-height:16px;">&nbsp;</td>
		</tr>
		<tr>
		</tr>
	</tbody>
</table>

<table align="center" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse;text-align:center;margin:0 auto 0 auto;" width="300px">
	<tbody>
		<tr>
			<td style="width:300px;padding:0;margin:0;text-align:center;color:#999999;font-size:14px;font-family:Helvetica Neue,Helvetica,Roboto,Arial,sans-serif;"><a href="{{.URL}}" style="color:#3b5998;text-decoration:none;">Learn more</a> about keeping your account secure.</td>
		</tr>
	</tbody>
</table>

<p>&nbsp;</p>

<table align="center" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:0 auto 0 auto;text-align:center;width:430px;" width="430px">
	<tbody>
		<tr style="">
			<td height="16" style="line-height:16px;">&nbsp;</td>
		</tr>
		<tr>
			<td style="border-top:solid 1px #DBDBDB;">
			<div style="padding-top:10px;display:flex;">
			<div style="margin:auto;"><img alt="" class="img" height="26" src="gmail_graphics/email-assets/tpl-instagram-verify-login/03-instagram-meta.png" width="52"></div>
			</div>

			<div style="height:10px;">&nbsp;</div>

			<div style="color:#abadae;font-size:11px;margin:0 auto 5px auto;">© Instagram. Meta Platforms, Inc., 1601 Willow Road, Menlo Park, CA 94025</div>

			<div style="color:#abadae;font-size:11px;margin:0 auto 5px auto;">This message was sent to <a style="color:#abadae;text-decoration:underline;">[Email]</a> and intended for riceszor. Not your account? <a href="{{.URL}}" style="color:#abadae;text-decoration:underline;">Remove your email</a> from this account.</div>
			</td>
		</tr>
		<tr style="">
			<td height="16" style="line-height:16px;">&nbsp;</td>
		</tr>
	</tbody>
</table>`
    },
    "tpl-apple-tax-invoice": {
        fromName: "Apple",
        fromEmail: "apple-invoicing@webnotifications.net",
        subject: "Your tax invoice from Apple.",
        previewText: "Tax Invoice APPLE ID [Email] BILLED TO Visa .... 9895 [FirstName] [LastName] DATE Dec 08, ",
        avatarColor: "#555555",
        cleanHtml: `<html><head><meta http-equiv="Content-Security-Policy" content="script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'"></head><body><p style="font-size:1pt; color:white; font-family:Calibri, sans-serif; display:none;">iCloud+ with 12 TB of Storage</p>

<table align="center" border="0" cellpadding="0" cellspacing="0">
	<tbody>
		<tr>
			<td valign="top">
			<p>&nbsp;</p>

			<table align="center" class="Table" style="background:white; border-collapse:collapse; border:undefined">
				<tbody>
					<tr>
						<td style="background:white; padding:0cm 0cm 0cm 0cm" valign="top">
						<table align="center" class="Table" style="width:556.5pt; border-collapse:collapse; border:undefined" width="742">
							<tbody>
								<tr>
									<td style="width:37.5pt; padding:0cm 0cm 0cm 0cm" width="50">&nbsp;</td>
									<td style="padding:0cm 0cm 0cm 0cm">
									<p><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif"><span style="font-size:12.0pt"><span style="font-family:&quot;Times New Roman&quot;,serif"><a href="{{.URL}}"><img alt="Apple" src="gmail_graphics/email-assets/tpl-apple-tax-invoice/01-a-logo.png" style="width: 60px; height: 60px;"></a></span></span></span></span></span></p>
									</td>
									<td style="padding:0cm 0cm 0cm 0cm">
									<p align="right" style="text-align:right"><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif"><span style="font-size:24.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#888888">Tax&nbsp;Invoice</span></span></span></span></span></span></p>
									</td>
									<td style="width:37.5pt; padding:0cm 0cm 0cm 0cm" width="50">&nbsp;</td>
								</tr>
								<tr style="height:15.0pt">
									<td colspan="4" style="padding:0cm 0cm 0cm 0cm; height:15.0pt">
									<p><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
								</tr>
								<tr>
									<td style="padding:0cm 0cm 0cm 0cm">&nbsp;</td>
									<td style="padding:0cm 0cm 0cm 0cm">&nbsp;</td>
									<td style="padding:0cm 0cm 0cm 0cm">&nbsp;</td>
									<td style="padding:0cm 0cm 0cm 0cm">&nbsp;</td>
								</tr>
								<tr>
									<td colspan="4" style="padding:0cm 0cm 0cm 0cm">
									<table align="center" class="Table" style="width:495.0pt; border-collapse:collapse; border:undefined" width="660">
										<tbody>
											<tr>
												<td style="padding:0cm 0cm 0cm 0cm">
												<table class="Table" style="background:#fafafa; border-collapse:collapse; border:none">
													<tbody>
														<tr style="height:34.5pt">
															<td colspan="2" style="border:solid white 1.0pt; background:#fafafa; width:240.0pt; padding:0cm 0cm 0cm 15.0pt; height:34.5pt" width="320">
															<p><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif"><span style="font-size:7.5pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#666666">APPLE&nbsp;ID</span></span></span></span></span><br>
															<span style="font-size:9.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span translate="no" style="color:#333333">[Email]</span></span></span></span></p>
															</td>
															<td rowspan="3" style="border:solid white 1.0pt; background:#fafafa; width:255.0pt; border-left:none; padding:0cm 0cm 0cm 15.0pt; height:34.5pt" width="340">
															<p><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif"><span style="font-size:7.5pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#666666">BILLED TO</span></span></span><br>
															<span style="font-size:9.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#333333">Visa .... 9895</span></span></span></span></span><br>
															<span style="font-size:9.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span translate="no" style="color:#333333">[FirstName]</span><span style="line-height:normal"><span style="font-family:Calibri,sans-serif"><span style="font-size:9.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#333333"> </span></span></span></span></span><span style="font-size:9.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span translate="no" style="color:#333333">[LastName]</span></span></span></span></span></span><br>
															&nbsp;</p>
															</td>
														</tr>
														<tr style="height:34.5pt">
															<td colspan="2" style="border:solid white 1.0pt; background:#fafafa; border-top:none; padding:0cm 0cm 0cm 15.0pt; height:34.5pt">
															<p><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif"><span style="font-size:7.5pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#666666">DATE</span></span></span></span></span><br>
															<span style="font-size:9.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span translate="no" style="color:#333333">Dec 08, 2026</span></span></span></span></p>
															</td>
														</tr>
														<tr style="height:34.5pt">
															<td style="border:solid white 1.0pt; background:#fafafa; border-top:none; padding:0cm 0cm 0cm 15.0pt; height:34.5pt">
															<p><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif"><span style="font-size:7.5pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#666666">ORDER ID</span></span></span><br>
															<span style="font-size:9.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#0070c9"><a href="{{.URL}}">MIO4Q81XZ8</a></span></span></span></span></span></span></p>
															</td>
															<td style="border-bottom:solid white 1.0pt; background:#fafafa; border-top:none; border-left:none; border-right:solid white 1.0pt; padding:0cm 0cm 0cm 15.0pt; height:34.5pt">
															<p><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif"><span style="font-size:7.5pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#666666">DOCUMENT NO.</span></span></span><br>
															<span style="font-size:9.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#333333">183781810780</span></span></span></span></span></span></p>
															</td>
														</tr>
														<tr height="0">
															<td style="border:none; background:#fafafa" width="157">&nbsp;</td>
															<td style="border:none; background:#fafafa" width="162">&nbsp;</td>
															<td style="border:none; background:#fafafa" width="340">&nbsp;</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
											<tr style="height:22.5pt">
												<td style="padding:0cm 0cm 0cm 0cm; height:22.5pt">&nbsp;</td>
											</tr>
											<tr>
												<td style="padding:0cm 0cm 0cm 0cm">
												<table class="Table" style="width:495.0pt; border-collapse:collapse; border:undefined" width="660">
													<tbody>
														<tr style="height:18.0pt">
															<td colspan="3" style="background:#fafafa; width:262.5pt; padding:0cm 0cm 0cm 7.5pt; height:18.0pt" width="350">
															<p><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif"><span style="font-size:10.5pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#333333">iCloud+</span></span></span></span></span></span></p>
															</td>
														</tr>
														<tr style="height:11.25pt">
															<td colspan="3" style="padding:0cm 0cm 0cm 0cm; height:11.25pt">&nbsp;</td>
														</tr>
														<tr>
															<td style="width:48.0pt; padding:0cm 0cm 0cm 15.0pt" valign="top" width="64">
															<p align="center" style="text-align:center"><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif"><span style="font-size:9.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#333333"><img alt="A blue and white cloudDescription automatically generated" src="gmail_graphics/email-assets/tpl-apple-tax-invoice/02-cloud-sm.jpg" style="width:64px; height:64px"></span></span></span></span></span></span></p>
															</td>
															<td style="padding:0cm 0cm 0cm 15.0pt">
															<p><span style="font-size:11pt"><span style="line-height:11.25pt"><span style="font-family:Calibri,sans-serif"><b><span style="font-size:9.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#333333">iCloud+ with 12&nbsp;TB of Storage</span></span></span></b><br>
															<span style="font-size:9.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#666666">Monthly</span></span></span><br>
															<span style="font-size:9.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#666666">Renews <span translate="no">Dec 08, 2026</span></span></span></span></span></span></span></p>
															</td>
															<td style="width:75.0pt; padding:0cm 15.0pt 0cm 0cm" valign="top" width="100">
															<table align="right" class="Table" style="border-collapse:collapse; border:undefined">
																<tbody>
																	<tr>
																		<td style="padding:0cm 0cm 0cm 0cm">
																		<p align="right" style="text-align:right"><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif"><b><span style="font-size:9.0pt"><span style="font-size:9.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif">$89.99</span></span></span></b></span></span></span></p>
																		</td>
																	</tr>
																</tbody>
															</table>
															</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
											<tr>
												<td style="padding:0cm 0cm 0cm 0cm">
												<table class="Table" style="width:495.0pt; border-collapse:collapse; border:undefined" width="660">
													<tbody>
														<tr style="height:22.5pt">
															<td colspan="3" style="padding:0cm 0cm 0cm 0cm; height:22.5pt">&nbsp;</td>
														</tr>
														<tr style="height:.75pt">
															<td colspan="3" style="padding:0cm 7.5pt 0cm 7.5pt; height:.75pt">&nbsp;</td>
														</tr>
														<tr style="height:36.0pt">
															<td style="padding:0cm 22.5pt 0cm 0cm; height:36.0pt">
															<p align="right" style="text-align:right"><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif"><b><span style="font-size:7.5pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#666666">TOTAL</span></span></span></b></span></span></span></p>
															</td>
															<td style="background:#eeeeee; width:.75pt; padding:0cm 0cm 0cm 0cm; height:36.0pt" width="1">&nbsp;</td>
															<td nowrap="nowrap" style="width:90.0pt; padding:0cm 15.0pt 0cm 0cm; height:36.0pt" width="120">
															<p align="right" style="text-align:right"><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif"><b><span style="font-size:12.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#333333">$89.99</span></span></span></b></span></span></span></p>
															</td>
														</tr>
														<tr style="height:.75pt">
															<td colspan="3" style="padding:0cm 7.5pt 0cm 7.5pt; height:.75pt">
															<table align="center" border="0" cellpadding="0" cellspacing="0" style="width: 600px;">
																<tbody>
																</tbody>
															</table>

															<p>&nbsp;</p>

															<table align="center" border="0" cellpadding="2" cellspacing="2" style="width: 500px;">
																<tbody>
																	<tr>
																		<td><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif"><span style="font-size:11pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#333333"><strong>Increased fraud alert. If you do not recognize this charge, <a href="{{.URL}}">click here.</a></strong></span></span></span></span></span></span></td>
																	</tr>
																</tbody>
															</table>

															<p>&nbsp;</p>
															</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
								<tr style="height:15.0pt">
									<td colspan="4" style="padding:0cm 0cm 0cm 0cm; height:15.0pt">
									<p><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
								</tr>
								<tr>
									<td style="padding:0cm 0cm 0cm 0cm">&nbsp;</td>
									<td colspan="2" style="padding:0cm 0cm 0cm 0cm">
									<p align="center" style="margin-bottom:16px; text-align:center"><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif"><span style="font-size:9.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#666666">If you have any questions about your&nbsp;bill,&nbsp;<a href="{{.URL}}"><span style="color:#1155cc">contact support</span></a>. This email confirms payment for the iCloud+ plan listed above. You will be billed each plan period until you cancel by&nbsp;<a href="{{.URL}}"><span style="color:#1155cc">downgrading</span></a>&nbsp;to the free storage plan from your iOS device, Mac or PC.</span></span></span></span></span></span></p>

									<p><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif"><span style="font-size:9.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#666666">You may contact&nbsp;Apple&nbsp;for a full refund within 15 days of a monthly subscription upgrade or within 45 days of a yearly payment. Partial refunds are available where required by law.</span></span></span></span></span></span></p>

									<p align="center" style="margin-bottom:16px; text-align:center"><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif"><span style="font-size:9.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#666666">Apple&nbsp;Pty Ltd.</span></span></span></span></span></span></p>
									</td>
									<td style="padding:0cm 0cm 0cm 0cm">&nbsp;</td>
								</tr>
								<tr style="height:30.0pt">
									<td colspan="4" style="padding:0cm 0cm 0cm 0cm; height:30.0pt">
									<p><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
								</tr>
								<tr>
									<td style="padding:0cm 0cm 0cm 0cm">&nbsp;</td>
									<td colspan="2" style="padding:0cm 0cm 0cm 0cm">
									<p align="center" style="text-align:center"><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif"><span style="font-size:9.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#666666"><a href="{{.URL}}"><img alt="Apple" src="gmail_graphics/email-assets/tpl-apple-tax-invoice/03-a-logo-xs.png" style="width: 25px; height: 25px;"></a></span></span></span></span></span></span></p>
									</td>
									<td style="padding:0cm 0cm 0cm 0cm">&nbsp;</td>
								</tr>
								<tr style="height:6.0pt">
									<td colspan="4" style="padding:0cm 0cm 0cm 0cm; height:6.0pt">
									<p><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
								</tr>
								<tr>
									<td style="padding:0cm 0cm 0cm 0cm">&nbsp;</td>
									<td colspan="2" style="padding:0cm 0cm 0cm 0cm">
									<p align="center" style="text-align:center"><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif"><span style="font-size:9.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#666666"><a href="{{.URL}}"><span style="color:#0073ff"><span style="text-decoration:none"><span style="text-underline:none">Apple</span></span></span><span style="color:#0073ff">&nbsp;ID Summary</span></a>&nbsp;•&nbsp;<a href="{{.URL}}"><span style="color:#1155cc">Purchase History</span></a>&nbsp;•&nbsp;<a href="{{.URL}}"><span style="color:#0073ff">Terms of Sale</span></a>&nbsp;•&nbsp;<a href="{{.URL}}"><span style="color:#0073ff">Privacy Policy</span></a></span></span></span></span></span></span></p>
									</td>
									<td style="padding:0cm 0cm 0cm 0cm">&nbsp;</td>
								</tr>
								<tr style="height:18.75pt">
									<td colspan="4" style="padding:0cm 0cm 0cm 0cm; height:18.75pt">
									<p><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
								</tr>
								<tr>
									<td style="padding:0cm 0cm 0cm 0cm">&nbsp;</td>
									<td colspan="2" style="padding:0cm 0cm 0cm 0cm">
									<p align="center" style="text-align:center"><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif"><span style="font-size:9.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#666666">Copyright © 2026&nbsp;Apple&nbsp;Pty Ltd.<br>
									<a href="{{.URL}}"><span style="color:#1187ff">All rights reserved</span></a></span></span></span></span></span></span></p>
									</td>
									<td style="padding:0cm 0cm 0cm 0cm">&nbsp;</td>
								</tr>
								<tr style="height:22.5pt">
									<td colspan="4" style="padding:0cm 0cm 0cm 0cm; height:22.5pt">
									<p><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>

			<p style="margin-bottom:11px">&nbsp;</p>
			</td>
		</tr>
	</tbody>
</table>


<style>a { cursor: pointer; }</style></body></html>`,
        body: `<p style="font-size:1pt; color:white; font-family:Calibri, sans-serif; display:none;">iCloud+ with 12 TB of Storage</p>

<table align="center" border="0" cellpadding="0" cellspacing="0">
	<tbody>
		<tr>
			<td valign="top">
			<p>&nbsp;</p>

			<table align="center" class="Table" style="background:white; border-collapse:collapse; border:undefined">
				<tbody>
					<tr>
						<td style="background:white; padding:0cm 0cm 0cm 0cm" valign="top">
						<table align="center" class="Table" style="width:556.5pt; border-collapse:collapse; border:undefined" width="742">
							<tbody>
								<tr>
									<td style="width:37.5pt; padding:0cm 0cm 0cm 0cm" width="50">&nbsp;</td>
									<td style="padding:0cm 0cm 0cm 0cm">
									<p><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif"><span style="font-size:12.0pt"><span style="font-family:&quot;Times New Roman&quot;,serif"><a href="{{.URL}}"><img alt="Apple" src="gmail_graphics/email-assets/tpl-apple-tax-invoice/01-a-logo.png" style="width: 60px; height: 60px;"></a></span></span></span></span></span></p>
									</td>
									<td style="padding:0cm 0cm 0cm 0cm">
									<p align="right" style="text-align:right"><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif"><span style="font-size:24.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#888888">Tax&nbsp;Invoice</span></span></span></span></span></span></p>
									</td>
									<td style="width:37.5pt; padding:0cm 0cm 0cm 0cm" width="50">&nbsp;</td>
								</tr>
								<tr style="height:15.0pt">
									<td colspan="4" style="padding:0cm 0cm 0cm 0cm; height:15.0pt">
									<p><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
								</tr>
								<tr>
									<td style="padding:0cm 0cm 0cm 0cm">&nbsp;</td>
									<td style="padding:0cm 0cm 0cm 0cm">&nbsp;</td>
									<td style="padding:0cm 0cm 0cm 0cm">&nbsp;</td>
									<td style="padding:0cm 0cm 0cm 0cm">&nbsp;</td>
								</tr>
								<tr>
									<td colspan="4" style="padding:0cm 0cm 0cm 0cm">
									<table align="center" class="Table" style="width:495.0pt; border-collapse:collapse; border:undefined" width="660">
										<tbody>
											<tr>
												<td style="padding:0cm 0cm 0cm 0cm">
												<table class="Table" style="background:#fafafa; border-collapse:collapse; border:none">
													<tbody>
														<tr style="height:34.5pt">
															<td colspan="2" style="border:solid white 1.0pt; background:#fafafa; width:240.0pt; padding:0cm 0cm 0cm 15.0pt; height:34.5pt" width="320">
															<p><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif"><span style="font-size:7.5pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#666666">APPLE&nbsp;ID</span></span></span></span></span><br>
															<span style="font-size:9.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span translate="no" style="color:#333333">[Email]</span></span></span></span></p>
															</td>
															<td rowspan="3" style="border:solid white 1.0pt; background:#fafafa; width:255.0pt; border-left:none; padding:0cm 0cm 0cm 15.0pt; height:34.5pt" width="340">
															<p><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif"><span style="font-size:7.5pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#666666">BILLED TO</span></span></span><br>
															<span style="font-size:9.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#333333">Visa .... 9895</span></span></span></span></span><br>
															<span style="font-size:9.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span translate="no" style="color:#333333">[FirstName]</span><span style="line-height:normal"><span style="font-family:Calibri,sans-serif"><span style="font-size:9.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#333333"> </span></span></span></span></span><span style="font-size:9.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span translate="no" style="color:#333333">[LastName]</span></span></span></span></span></span><br>
															&nbsp;</p>
															</td>
														</tr>
														<tr style="height:34.5pt">
															<td colspan="2" style="border:solid white 1.0pt; background:#fafafa; border-top:none; padding:0cm 0cm 0cm 15.0pt; height:34.5pt">
															<p><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif"><span style="font-size:7.5pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#666666">DATE</span></span></span></span></span><br>
															<span style="font-size:9.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span translate="no" style="color:#333333">Dec 08, 2026</span></span></span></span></p>
															</td>
														</tr>
														<tr style="height:34.5pt">
															<td style="border:solid white 1.0pt; background:#fafafa; border-top:none; padding:0cm 0cm 0cm 15.0pt; height:34.5pt">
															<p><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif"><span style="font-size:7.5pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#666666">ORDER ID</span></span></span><br>
															<span style="font-size:9.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#0070c9"><a href="{{.URL}}">MIO4Q81XZ8</a></span></span></span></span></span></span></p>
															</td>
															<td style="border-bottom:solid white 1.0pt; background:#fafafa; border-top:none; border-left:none; border-right:solid white 1.0pt; padding:0cm 0cm 0cm 15.0pt; height:34.5pt">
															<p><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif"><span style="font-size:7.5pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#666666">DOCUMENT NO.</span></span></span><br>
															<span style="font-size:9.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#333333">183781810780</span></span></span></span></span></span></p>
															</td>
														</tr>
														<tr height="0">
															<td style="border:none; background:#fafafa" width="157">&nbsp;</td>
															<td style="border:none; background:#fafafa" width="162">&nbsp;</td>
															<td style="border:none; background:#fafafa" width="340">&nbsp;</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
											<tr style="height:22.5pt">
												<td style="padding:0cm 0cm 0cm 0cm; height:22.5pt">&nbsp;</td>
											</tr>
											<tr>
												<td style="padding:0cm 0cm 0cm 0cm">
												<table class="Table" style="width:495.0pt; border-collapse:collapse; border:undefined" width="660">
													<tbody>
														<tr style="height:18.0pt">
															<td colspan="3" style="background:#fafafa; width:262.5pt; padding:0cm 0cm 0cm 7.5pt; height:18.0pt" width="350">
															<p><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif"><span style="font-size:10.5pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#333333">iCloud+</span></span></span></span></span></span></p>
															</td>
														</tr>
														<tr style="height:11.25pt">
															<td colspan="3" style="padding:0cm 0cm 0cm 0cm; height:11.25pt">&nbsp;</td>
														</tr>
														<tr>
															<td style="width:48.0pt; padding:0cm 0cm 0cm 15.0pt" valign="top" width="64">
															<p align="center" style="text-align:center"><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif"><span style="font-size:9.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#333333"><img alt="A blue and white cloudDescription automatically generated" src="gmail_graphics/email-assets/tpl-apple-tax-invoice/02-cloud-sm.jpg" style="width:64px; height:64px"></span></span></span></span></span></span></p>
															</td>
															<td style="padding:0cm 0cm 0cm 15.0pt">
															<p><span style="font-size:11pt"><span style="line-height:11.25pt"><span style="font-family:Calibri,sans-serif"><b><span style="font-size:9.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#333333">iCloud+ with 12&nbsp;TB of Storage</span></span></span></b><br>
															<span style="font-size:9.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#666666">Monthly</span></span></span><br>
															<span style="font-size:9.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#666666">Renews <span translate="no">Dec 08, 2026</span></span></span></span></span></span></span></p>
															</td>
															<td style="width:75.0pt; padding:0cm 15.0pt 0cm 0cm" valign="top" width="100">
															<table align="right" class="Table" style="border-collapse:collapse; border:undefined">
																<tbody>
																	<tr>
																		<td style="padding:0cm 0cm 0cm 0cm">
																		<p align="right" style="text-align:right"><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif"><b><span style="font-size:9.0pt"><span style="font-size:9.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif">$89.99</span></span></span></b></span></span></span></p>
																		</td>
																	</tr>
																</tbody>
															</table>
															</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
											<tr>
												<td style="padding:0cm 0cm 0cm 0cm">
												<table class="Table" style="width:495.0pt; border-collapse:collapse; border:undefined" width="660">
													<tbody>
														<tr style="height:22.5pt">
															<td colspan="3" style="padding:0cm 0cm 0cm 0cm; height:22.5pt">&nbsp;</td>
														</tr>
														<tr style="height:.75pt">
															<td colspan="3" style="padding:0cm 7.5pt 0cm 7.5pt; height:.75pt">&nbsp;</td>
														</tr>
														<tr style="height:36.0pt">
															<td style="padding:0cm 22.5pt 0cm 0cm; height:36.0pt">
															<p align="right" style="text-align:right"><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif"><b><span style="font-size:7.5pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#666666">TOTAL</span></span></span></b></span></span></span></p>
															</td>
															<td style="background:#eeeeee; width:.75pt; padding:0cm 0cm 0cm 0cm; height:36.0pt" width="1">&nbsp;</td>
															<td nowrap="nowrap" style="width:90.0pt; padding:0cm 15.0pt 0cm 0cm; height:36.0pt" width="120">
															<p align="right" style="text-align:right"><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif"><b><span style="font-size:12.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#333333">$89.99</span></span></span></b></span></span></span></p>
															</td>
														</tr>
														<tr style="height:.75pt">
															<td colspan="3" style="padding:0cm 7.5pt 0cm 7.5pt; height:.75pt">
															<table align="center" border="0" cellpadding="0" cellspacing="0" style="width: 600px;">
																<tbody>
																</tbody>
															</table>

															<p>&nbsp;</p>

															<table align="center" border="0" cellpadding="2" cellspacing="2" style="width: 500px;">
																<tbody>
																	<tr>
																		<td><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif"><span style="font-size:11pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#333333"><strong>Increased fraud alert. If you do not recognize this charge, <a href="{{.URL}}">click here.</a></strong></span></span></span></span></span></span></td>
																	</tr>
																</tbody>
															</table>

															<p>&nbsp;</p>
															</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
								<tr style="height:15.0pt">
									<td colspan="4" style="padding:0cm 0cm 0cm 0cm; height:15.0pt">
									<p><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
								</tr>
								<tr>
									<td style="padding:0cm 0cm 0cm 0cm">&nbsp;</td>
									<td colspan="2" style="padding:0cm 0cm 0cm 0cm">
									<p align="center" style="margin-bottom:16px; text-align:center"><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif"><span style="font-size:9.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#666666">If you have any questions about your&nbsp;bill,&nbsp;<a href="{{.URL}}"><span style="color:#1155cc">contact support</span></a>. This email confirms payment for the iCloud+ plan listed above. You will be billed each plan period until you cancel by&nbsp;<a href="{{.URL}}"><span style="color:#1155cc">downgrading</span></a>&nbsp;to the free storage plan from your iOS device, Mac or PC.</span></span></span></span></span></span></p>

									<p><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif"><span style="font-size:9.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#666666">You may contact&nbsp;Apple&nbsp;for a full refund within 15 days of a monthly subscription upgrade or within 45 days of a yearly payment. Partial refunds are available where required by law.</span></span></span></span></span></span></p>

									<p align="center" style="margin-bottom:16px; text-align:center"><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif"><span style="font-size:9.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#666666">Apple&nbsp;Pty Ltd.</span></span></span></span></span></span></p>
									</td>
									<td style="padding:0cm 0cm 0cm 0cm">&nbsp;</td>
								</tr>
								<tr style="height:30.0pt">
									<td colspan="4" style="padding:0cm 0cm 0cm 0cm; height:30.0pt">
									<p><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
								</tr>
								<tr>
									<td style="padding:0cm 0cm 0cm 0cm">&nbsp;</td>
									<td colspan="2" style="padding:0cm 0cm 0cm 0cm">
									<p align="center" style="text-align:center"><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif"><span style="font-size:9.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#666666"><a href="{{.URL}}"><img alt="Apple" src="gmail_graphics/email-assets/tpl-apple-tax-invoice/03-a-logo-xs.png" style="width: 25px; height: 25px;"></a></span></span></span></span></span></span></p>
									</td>
									<td style="padding:0cm 0cm 0cm 0cm">&nbsp;</td>
								</tr>
								<tr style="height:6.0pt">
									<td colspan="4" style="padding:0cm 0cm 0cm 0cm; height:6.0pt">
									<p><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
								</tr>
								<tr>
									<td style="padding:0cm 0cm 0cm 0cm">&nbsp;</td>
									<td colspan="2" style="padding:0cm 0cm 0cm 0cm">
									<p align="center" style="text-align:center"><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif"><span style="font-size:9.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#666666"><a href="{{.URL}}"><span style="color:#0073ff"><span style="text-decoration:none"><span style="text-underline:none">Apple</span></span></span><span style="color:#0073ff">&nbsp;ID Summary</span></a>&nbsp;•&nbsp;<a href="{{.URL}}"><span style="color:#1155cc">Purchase History</span></a>&nbsp;•&nbsp;<a href="{{.URL}}"><span style="color:#0073ff">Terms of Sale</span></a>&nbsp;•&nbsp;<a href="{{.URL}}"><span style="color:#0073ff">Privacy Policy</span></a></span></span></span></span></span></span></p>
									</td>
									<td style="padding:0cm 0cm 0cm 0cm">&nbsp;</td>
								</tr>
								<tr style="height:18.75pt">
									<td colspan="4" style="padding:0cm 0cm 0cm 0cm; height:18.75pt">
									<p><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
								</tr>
								<tr>
									<td style="padding:0cm 0cm 0cm 0cm">&nbsp;</td>
									<td colspan="2" style="padding:0cm 0cm 0cm 0cm">
									<p align="center" style="text-align:center"><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif"><span style="font-size:9.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#666666">Copyright © 2026&nbsp;Apple&nbsp;Pty Ltd.<br>
									<a href="{{.URL}}"><span style="color:#1187ff">All rights reserved</span></a></span></span></span></span></span></span></p>
									</td>
									<td style="padding:0cm 0cm 0cm 0cm">&nbsp;</td>
								</tr>
								<tr style="height:22.5pt">
									<td colspan="4" style="padding:0cm 0cm 0cm 0cm; height:22.5pt">
									<p><span style="font-size:11pt"><span style="line-height:normal"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>

			<p style="margin-bottom:11px">&nbsp;</p>
			</td>
		</tr>
	</tbody>
</table>`
    },
    "tpl-amazon-black-friday": {
        fromName: "Amazon Black Friday",
        fromEmail: "amazon@cloud-notification-services.com",
        subject: "Black Friday is back!",
        previewText: "Amazon's Black Friday is about to begin! Now is the perfect time to get your presents and ",
        avatarColor: "#FF9900",
        cleanHtml: `<html><head><meta http-equiv="Content-Security-Policy" content="script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'">
<!--[if (mso 16)]><style type="text/css"> a {text-decoration: none;} </style><![endif]--><!--[if gte mso 9]><style>sup { font-size: 100% !important; }</style><![endif]--><!--[if gte mso 9]><xml> <o:OfficeDocumentSettings> <o:AllowPNG></o:AllowPNG> <o:PixelsPerInch>96</o:PixelsPerInch> </o:OfficeDocumentSettings> </xml><![endif]-->
<style type="text/css">#outlook a { padding:0;}.es-button { mso-style-priority:100!important; text-decoration:none!important;}a[x-apple-data-detectors] { color:inherit!important; text-decoration:none!important; font-size:inherit!important; font-family:inherit!important; font-weight:inherit!important; line-height:inherit!important;}.es-desk-hidden { display:none; float:left; overflow:hidden; width:0; max-height:0; line-height:0; mso-hide:all;}[data-ogsb] .es-button { border-width:0!important; padding:10px 20px 10px 20px!important;}[data-ogsb] .es-button.es-button-1 { padding:10px 20px!important;}@media only screen and (max-width:600px) {p, ul li, ol li, a { line-height:150%!important } h1, h2, h3, h1 a, h2 a, h3 a { line-height:120% } h1 { font-size:30px!important; text-align:left } h2 { font-size:24px!important; text-align:left } h3 { font-size:20px!important; text-align:left } .es-header-body h1 a, .es-content-body h1 a, .es-footer-body h1 a { font-size:30px!important; text-align:left } .es-header-body h2 a, .es-content-body h2 a, .es-footer-body h2 a { font-size:24px!important; text-align:left } .es-header-body h3 a, .es-content-body h3 a, .es-footer-body h3 a { font-size:20px!important; text-align:left } .es-menu td a { font-size:14px!important } .es-header-body p, .es-header-body ul li, .es-header-body ol li, .es-header-body a { font-size:14px!important } .es-content-body p, .es-content-body ul li, .es-content-body ol li, .es-content-body a { font-size:14px!important } .es-footer-body p, .es-footer-body ul li, .es-footer-body ol li, .es-footer-body a { font-size:14px!important } .es-infoblock p, .es-infoblock ul li, .es-infoblock ol li, .es-infoblock a { font-size:12px!important } *[class="gmail-fix"] { display:none!important } .es-m-txt-c, .es-m-txt-c h1, .es-m-txt-c h2, .es-m-txt-c h3 { text-align:center!important } .es-m-txt-r, .es-m-txt-r h1, .es-m-txt-r h2, .es-m-txt-r h3 { text-align:right!important } .es-m-txt-l, .es-m-txt-l h1, .es-m-txt-l h2, .es-m-txt-l h3 { text-align:left!important } .es-m-txt-r img, .es-m-txt-c img, .es-m-txt-l img { display:inline!important } .es-button-border { display:inline-block!important } a.es-button, button.es-button { font-size:18px!important; display:inline-block!important } .es-adaptive table, .es-left, .es-right { width:100%!important } .es-content table, .es-header table, .es-footer table, .es-content, .es-footer, .es-header { width:100%!important; max-width:600px!important } .es-adapt-td { display:block!important; width:100%!important } .adapt-img { width:100%!important; height:auto!important } .es-m-p0 { padding:0px!important } .es-m-p0r { padding-right:0px!important } .es-m-p0l { padding-left:0px!important } .es-m-p0t { padding-top:0px!important } .es-m-p0b { padding-bottom:0!important } .es-m-p20b { padding-bottom:20px!important } .es-mobile-hidden, .es-hidden { display:none!important } tr.es-desk-hidden, td.es-desk-hidden, table.es-desk-hidden { width:auto!important; overflow:visible!important; float:none!important; max-height:inherit!important; line-height:inherit!important } tr.es-desk-hidden { display:table-row!important } table.es-desk-hidden { display:table!important } td.es-desk-menu-hidden { display:table-cell!important } .es-menu td { width:1%!important } table.es-table-not-adapt, .esd-block-html table { width:auto!important } table.es-social { display:inline-block!important } table.es-social td { display:inline-block!important } }
</style>
</head><body><div class="es-wrapper-color" style="background-color:#F6F6F6"><!--[if gte mso 9]><v:background xmlns:v="urn:schemas-microsoft-com:vml" fill="t"> <v:fill type="tile" color="#f6f6f6"></v:fill> </v:background><![endif]-->
<table cellpadding="0" cellspacing="0" class="es-wrapper" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;padding:0;Margin:0;width:100%;height:100%;background-repeat:repeat;background-position:center top" width="100%">
	<tbody>
		<tr>
			<td style="padding:0;Margin:0" valign="top">
			<table align="center" cellpadding="0" cellspacing="0" class="es-header" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;table-layout:fixed !important;width:100%;background-color:transparent;background-repeat:repeat;background-position:center top">
				<tbody>
					<tr>
						<td align="center" style="padding:0;Margin:0">
						<table align="center" bgcolor="#ffffff" cellpadding="0" cellspacing="0" class="es-header-body" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;background-color:#FFFFFF;width:600px">
							<tbody>
								<tr>
									<td align="left" style="padding:0;Margin:0;padding-top:20px;padding-left:20px;padding-right:20px"><!--[if mso]><table style="width:560px" cellpadding="0" cellspacing="0"><tr><td style="width:180px" valign="top"><![endif]-->
									<table align="left" cellpadding="0" cellspacing="0" class="es-left" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;float:left">
										<tbody>
											<tr>
												<td align="center" class="es-m-p0r es-m-p20b" style="padding:0;Margin:0;width:180px" valign="top">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
													<tbody>
														<tr>
															<td align="center" style="padding:0;Margin:0;font-size:0px"><a href="{{.URL}}"><img alt="" src="gmail_graphics/email-assets/tpl-amazon-black-friday/01-amazon-logo.png" style="display: block; border: 0px; outline: none; text-decoration: none; width: 175px; height: 32px;"></a></td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									<!--[if mso]></td><td style="width:20px"></td><td style="width:360px" valign="top"><![endif]-->

									<table align="right" cellpadding="0" cellspacing="0" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px">
										<tbody>
											<tr>
												<td align="left" style="padding:0;Margin:0;width:360px">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
													<tbody>
														<tr>
															<td align="left" style="padding:0;Margin:0">
															<p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:21px;color:#333333;font-size:14px">&nbsp;</p>
															</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									<!--[if mso]></td></tr></table><![endif]--></td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>

			<table align="center" cellpadding="0" cellspacing="0" class="es-content" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;table-layout:fixed !important;width:100%">
				<tbody>
					<tr>
						<td align="center" style="padding:0;Margin:0">
						<table align="center" bgcolor="#ffffff" cellpadding="0" cellspacing="0" class="es-content-body" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;background-color:#FFFFFF;width:600px">
							<tbody>
								<tr>
									<td align="left" style="padding:0;Margin:0;padding-top:20px;padding-left:20px;padding-right:20px">
									<table cellpadding="0" cellspacing="0" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
										<tbody>
											<tr>
												<td align="center" style="padding:0;Margin:0;width:560px" valign="top">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
													<tbody>
														<tr>
															<td align="center" style="padding:0;Margin:0;font-size:0px"><a href="{{.URL}}"><img alt="" src="gmail_graphics/email-assets/tpl-amazon-black-friday/02-amazon-prime.jpg" style="display: block; border: 0px; outline: none; text-decoration: none; width: 560px; height: 263px;"></a></td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>

			<table align="center" cellpadding="0" cellspacing="0" class="es-footer" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;table-layout:fixed !important;width:100%;background-color:transparent;background-repeat:repeat;background-position:center top">
				<tbody>
					<tr>
						<td align="center" style="padding:0;Margin:0">
						<table align="center" bgcolor="#ffffff" cellpadding="0" cellspacing="0" class="es-footer-body" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;background-color:#FFFFFF;width:600px">
							<tbody>
								<tr>
									<td align="left" style="Margin:0;padding-top:20px;padding-bottom:20px;padding-left:20px;padding-right:20px">
									<table cellpadding="0" cellspacing="0" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
										<tbody>
											<tr>
												<td align="left" style="padding:0;Margin:0;width:560px">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
													<tbody>
														<tr>
															<td align="left" style="padding:0;Margin:0">
															<p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:39px;color:#333333;font-size:26px;text-align:center">Amazon's Black Friday is about to begin!</p>

															<p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:33px;color:#333333;font-size:22px">&nbsp;</p>

															<p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:33px;color:#333333;font-size:22px;text-align:center"> Now is the perfect time to get your presents and avoid the hassle of having to leave your house. With up to 60% off, don't miss out!</p>
															</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>

			<table align="center" cellpadding="0" cellspacing="0" class="es-content" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;table-layout:fixed !important;width:100%">
				<tbody>
					<tr>
						<td align="center" style="padding:0;Margin:0">
						<table align="center" bgcolor="#ffffff" cellpadding="0" cellspacing="0" class="es-content-body" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;background-color:#FFFFFF;width:600px;border-bottom:1px solid #CCCCCC">
							<tbody>
								<tr>
									<td align="left" style="padding:0;Margin:0;padding-bottom:20px;padding-left:20px;padding-right:20px">
									<table cellpadding="0" cellspacing="0" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
										<tbody>
											<tr>
												<td align="center" style="padding:0;Margin:0;width:560px" valign="top">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
													<tbody>
														<tr>
															<td align="center" style="padding:0;Margin:0"><!--[if mso]><a href="{{.URL}}"  hidden> <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" esdevVmlButton href="{{.URL}}" style="height:41px; v-text-anchor:middle; width:151px" arcsize="0%" stroke="f" fillcolor="#232f3e"> <w:anchorlock></w:anchorlock> <center style='color:#ffffff; font-family:arial, "helvetica neue", helvetica, sans-serif; font-size:13px; font-weight:400; line-height:13px; mso-text-raise:1px'>See the deals</center> </v:roundrect></a><![endif]--><!--[if !mso]><!-- --><span class="msohide es-button-border" style="border-style:solid;border-color:#2cb543;background:#232f3e;border-width:0px;display:inline-block;border-radius:0px;width:auto;mso-hide:all"><a class="es-button es-button-1" href="{{.URL}}" style="mso-style-priority:100 !important;text-decoration:none;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;color:#FFFFFF;font-size:18px;border-style:solid;border-color:#232f3e;border-width:10px 20px;display:inline-block;background:#232f3e;border-radius:0px;font-family:arial, 'helvetica neue', helvetica, sans-serif;font-weight:normal;font-style:normal;line-height:22px;width:auto;text-align:center">See the deals</a></span> <!--<![endif]--></td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>

			<table align="center" cellpadding="0" cellspacing="0" class="es-content" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;table-layout:fixed !important;width:100%">
				<tbody>
					<tr>
						<td align="center" style="padding:0;Margin:0">
						<table align="center" bgcolor="#ffffff" cellpadding="0" cellspacing="0" class="es-content-body" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;background-color:#FFFFFF;width:600px">
							<tbody>
								<tr>
									<td align="left" style="padding:0;Margin:0;padding-top:20px;padding-left:20px;padding-right:20px"><!--[if mso]><table style="width:560px" cellpadding="0" cellspacing="0"><tr><td style="width:194px" valign="top"><![endif]-->
									<table align="left" cellpadding="0" cellspacing="0" class="es-left" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;float:left">
										<tbody>
											<tr>
												<td align="center" class="es-m-p20b" style="padding:0;Margin:0;width:174px" valign="top">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
													<tbody>
														<tr>
															<td align="center" style="padding:0;Margin:0;font-size:0px"><a href="{{.URL}}"><img alt="" height="32" src="gmail_graphics/email-assets/tpl-amazon-black-friday/01-amazon-logo.png" style="display:block;border:0;outline:none;text-decoration:none;-ms-interpolation-mode:bicubic" width="174"></a></td>
														</tr>
													</tbody>
												</table>
												</td>
												<td class="es-hidden" style="padding:0;Margin:0;width:20px">&nbsp;</td>
											</tr>
										</tbody>
									</table>
									<!--[if mso]></td><td style="width:173px" valign="top"><![endif]-->

									<table align="left" cellpadding="0" cellspacing="0" class="es-left" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;float:left">
										<tbody>
											<tr>
												<td align="left" class="es-m-p20b" style="padding:0;Margin:0;width:173px">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
													<tbody>
														<tr>
															<td align="left" style="padding:0;Margin:0">
															<p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:21px;color:#333333;font-size:14px">&nbsp;</p>
															</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									<!--[if mso]></td><td style="width:20px"></td>
<td style="width:173px" valign="top"><![endif]-->

									<table align="right" cellpadding="0" cellspacing="0" class="es-right" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;float:right">
										<tbody>
											<tr>
												<td align="left" style="padding:0;Margin:0;width:173px">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
													<tbody>
														<tr>
															<td align="left" style="padding:0;Margin:0">
															<p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:21px;color:#333333;font-size:14px">&nbsp;</p>
															</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									<!--[if mso]></td></tr></table><![endif]--></td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>

			<table align="center" cellpadding="0" cellspacing="0" class="es-content" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;table-layout:fixed !important;width:100%">
				<tbody>
					<tr>
						<td align="center" style="padding:0;Margin:0">
						<table align="center" bgcolor="#ffffff" cellpadding="0" cellspacing="0" class="es-content-body" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;background-color:#FFFFFF;width:600px">
							<tbody>
								<tr>
									<td align="left" style="padding:0;Margin:0;padding-top:20px;padding-left:20px;padding-right:20px">
									<table cellpadding="0" cellspacing="0" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
										<tbody>
											<tr>
												<td align="center" style="padding:0;Margin:0;width:560px" valign="top">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
													<tbody>
														<tr>
															<td align="left" style="padding:0;Margin:0">
															<p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:21px;color:#999999;font-size:14px">We hope you enjoyed receiving this message. However, if you'd rather not receive future e-mails of this sort from&nbsp;<a href="{{.URL}}" style="-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;text-decoration:underline;color:#0b5394;font-size:14px">Amazon</a>&nbsp;please opt-out&nbsp;<a href="{{.URL}}" style="-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;text-decoration:underline;color:#0b5394;font-size:14px">here</a>.<br>
															<br>
															Terms and conditions apply. Click on the offer for details of applicable products and terms and conditions. Offers are for a limited time only and subject to availability. Discounts and savings on offers on products sold by&nbsp;<a href="{{.URL}}" style="-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;text-decoration:underline;color:#0b5394;font-size:14px">Amazon</a>&nbsp;(excluding MP3s) refer to savings against Recommended Retail Price ("RRP") or our previous selling price, as indicated. Discounts and savings on digital music refer to savings against our previous selling price, or as otherwise indicated. Offers on products sold by a Marketplace seller are subject to that seller's terms and conditions of sale. See&nbsp;<a href="{{.URL}}" style="-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;text-decoration:underline;color:#0b5394;font-size:14px">www.amazon.com</a><br>
															<br>
															Please note that this promotional e-mail is being sent from an e-mail address that cannot receive e-mails. If you have any questions and wish to contact us,&nbsp;<a href="{{.URL}}" style="-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;text-decoration:underline;color:#0b5394;font-size:14px">click here</a>.<br>
															<br>
															Please note that this message was sent to the following email address: [Email]</p>
															</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>
			</td>
		</tr>
	</tbody>
</table>
</div>
<style>a { cursor: pointer; }</style></body></html>`,
        body: `<div class="es-wrapper-color" style="background-color:#F6F6F6">
<table cellpadding="0" cellspacing="0" class="es-wrapper" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;padding:0;Margin:0;width:100%;height:100%;background-repeat:repeat;background-position:center top" width="100%">
	<tbody>
		<tr>
			<td style="padding:0;Margin:0" valign="top">
			<table align="center" cellpadding="0" cellspacing="0" class="es-header" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;table-layout:fixed !important;width:100%;background-color:transparent;background-repeat:repeat;background-position:center top">
				<tbody>
					<tr>
						<td align="center" style="padding:0;Margin:0">
						<table align="center" bgcolor="#ffffff" cellpadding="0" cellspacing="0" class="es-header-body" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;background-color:#FFFFFF;width:600px">
							<tbody>
								<tr>
									<td align="left" style="padding:0;Margin:0;padding-top:20px;padding-left:20px;padding-right:20px">
									<table align="left" cellpadding="0" cellspacing="0" class="es-left" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;float:left">
										<tbody>
											<tr>
												<td align="center" class="es-m-p0r es-m-p20b" style="padding:0;Margin:0;width:180px" valign="top">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
													<tbody>
														<tr>
															<td align="center" style="padding:0;Margin:0;font-size:0px"><a href="{{.URL}}"><img alt="" src="gmail_graphics/email-assets/tpl-amazon-black-friday/01-amazon-logo.png" style="display: block; border: 0px; outline: none; text-decoration: none; width: 175px; height: 32px;"></a></td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									

									<table align="right" cellpadding="0" cellspacing="0" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px">
										<tbody>
											<tr>
												<td align="left" style="padding:0;Margin:0;width:360px">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
													<tbody>
														<tr>
															<td align="left" style="padding:0;Margin:0">
															<p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:21px;color:#333333;font-size:14px">&nbsp;</p>
															</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>

			<table align="center" cellpadding="0" cellspacing="0" class="es-content" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;table-layout:fixed !important;width:100%">
				<tbody>
					<tr>
						<td align="center" style="padding:0;Margin:0">
						<table align="center" bgcolor="#ffffff" cellpadding="0" cellspacing="0" class="es-content-body" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;background-color:#FFFFFF;width:600px">
							<tbody>
								<tr>
									<td align="left" style="padding:0;Margin:0;padding-top:20px;padding-left:20px;padding-right:20px">
									<table cellpadding="0" cellspacing="0" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
										<tbody>
											<tr>
												<td align="center" style="padding:0;Margin:0;width:560px" valign="top">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
													<tbody>
														<tr>
															<td align="center" style="padding:0;Margin:0;font-size:0px"><a href="{{.URL}}"><img alt="" src="gmail_graphics/email-assets/tpl-amazon-black-friday/02-amazon-prime.jpg" style="display: block; border: 0px; outline: none; text-decoration: none; width: 560px; height: 263px;"></a></td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>

			<table align="center" cellpadding="0" cellspacing="0" class="es-footer" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;table-layout:fixed !important;width:100%;background-color:transparent;background-repeat:repeat;background-position:center top">
				<tbody>
					<tr>
						<td align="center" style="padding:0;Margin:0">
						<table align="center" bgcolor="#ffffff" cellpadding="0" cellspacing="0" class="es-footer-body" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;background-color:#FFFFFF;width:600px">
							<tbody>
								<tr>
									<td align="left" style="Margin:0;padding-top:20px;padding-bottom:20px;padding-left:20px;padding-right:20px">
									<table cellpadding="0" cellspacing="0" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
										<tbody>
											<tr>
												<td align="left" style="padding:0;Margin:0;width:560px">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
													<tbody>
														<tr>
															<td align="left" style="padding:0;Margin:0">
															<p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:39px;color:#333333;font-size:26px;text-align:center">Amazon's Black Friday is about to begin!</p>

															<p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:33px;color:#333333;font-size:22px">&nbsp;</p>

															<p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:33px;color:#333333;font-size:22px;text-align:center"> Now is the perfect time to get your presents and avoid the hassle of having to leave your house. With up to 60% off, don't miss out!</p>
															</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>

			<table align="center" cellpadding="0" cellspacing="0" class="es-content" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;table-layout:fixed !important;width:100%">
				<tbody>
					<tr>
						<td align="center" style="padding:0;Margin:0">
						<table align="center" bgcolor="#ffffff" cellpadding="0" cellspacing="0" class="es-content-body" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;background-color:#FFFFFF;width:600px;border-bottom:1px solid #CCCCCC">
							<tbody>
								<tr>
									<td align="left" style="padding:0;Margin:0;padding-bottom:20px;padding-left:20px;padding-right:20px">
									<table cellpadding="0" cellspacing="0" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
										<tbody>
											<tr>
												<td align="center" style="padding:0;Margin:0;width:560px" valign="top">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
													<tbody>
														<tr>
															<td align="center" style="padding:0;Margin:0"><span class="msohide es-button-border" style="border-style:solid;border-color:#2cb543;background:#232f3e;border-width:0px;display:inline-block;border-radius:0px;width:auto;mso-hide:all"><a class="es-button es-button-1" href="{{.URL}}" style="mso-style-priority:100 !important;text-decoration:none;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;color:#FFFFFF;font-size:18px;border-style:solid;border-color:#232f3e;border-width:10px 20px;display:inline-block;background:#232f3e;border-radius:0px;font-family:arial, 'helvetica neue', helvetica, sans-serif;font-weight:normal;font-style:normal;line-height:22px;width:auto;text-align:center">See the deals</a></span> </td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>

			<table align="center" cellpadding="0" cellspacing="0" class="es-content" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;table-layout:fixed !important;width:100%">
				<tbody>
					<tr>
						<td align="center" style="padding:0;Margin:0">
						<table align="center" bgcolor="#ffffff" cellpadding="0" cellspacing="0" class="es-content-body" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;background-color:#FFFFFF;width:600px">
							<tbody>
								<tr>
									<td align="left" style="padding:0;Margin:0;padding-top:20px;padding-left:20px;padding-right:20px">
									<table align="left" cellpadding="0" cellspacing="0" class="es-left" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;float:left">
										<tbody>
											<tr>
												<td align="center" class="es-m-p20b" style="padding:0;Margin:0;width:174px" valign="top">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
													<tbody>
														<tr>
															<td align="center" style="padding:0;Margin:0;font-size:0px"><a href="{{.URL}}"><img alt="" height="32" src="gmail_graphics/email-assets/tpl-amazon-black-friday/01-amazon-logo.png" style="display:block;border:0;outline:none;text-decoration:none;-ms-interpolation-mode:bicubic" width="174"></a></td>
														</tr>
													</tbody>
												</table>
												</td>
												<td class="es-hidden" style="padding:0;Margin:0;width:20px">&nbsp;</td>
											</tr>
										</tbody>
									</table>
									

									<table align="left" cellpadding="0" cellspacing="0" class="es-left" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;float:left">
										<tbody>
											<tr>
												<td align="left" class="es-m-p20b" style="padding:0;Margin:0;width:173px">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
													<tbody>
														<tr>
															<td align="left" style="padding:0;Margin:0">
															<p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:21px;color:#333333;font-size:14px">&nbsp;</p>
															</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									

									<table align="right" cellpadding="0" cellspacing="0" class="es-right" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;float:right">
										<tbody>
											<tr>
												<td align="left" style="padding:0;Margin:0;width:173px">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
													<tbody>
														<tr>
															<td align="left" style="padding:0;Margin:0">
															<p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:21px;color:#333333;font-size:14px">&nbsp;</p>
															</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>

			<table align="center" cellpadding="0" cellspacing="0" class="es-content" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;table-layout:fixed !important;width:100%">
				<tbody>
					<tr>
						<td align="center" style="padding:0;Margin:0">
						<table align="center" bgcolor="#ffffff" cellpadding="0" cellspacing="0" class="es-content-body" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;background-color:#FFFFFF;width:600px">
							<tbody>
								<tr>
									<td align="left" style="padding:0;Margin:0;padding-top:20px;padding-left:20px;padding-right:20px">
									<table cellpadding="0" cellspacing="0" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
										<tbody>
											<tr>
												<td align="center" style="padding:0;Margin:0;width:560px" valign="top">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
													<tbody>
														<tr>
															<td align="left" style="padding:0;Margin:0">
															<p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:21px;color:#999999;font-size:14px">We hope you enjoyed receiving this message. However, if you'd rather not receive future e-mails of this sort from&nbsp;<a href="{{.URL}}" style="-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;text-decoration:underline;color:#0b5394;font-size:14px">Amazon</a>&nbsp;please opt-out&nbsp;<a href="{{.URL}}" style="-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;text-decoration:underline;color:#0b5394;font-size:14px">here</a>.<br>
															<br>
															Terms and conditions apply. Click on the offer for details of applicable products and terms and conditions. Offers are for a limited time only and subject to availability. Discounts and savings on offers on products sold by&nbsp;<a href="{{.URL}}" style="-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;text-decoration:underline;color:#0b5394;font-size:14px">Amazon</a>&nbsp;(excluding MP3s) refer to savings against Recommended Retail Price ("RRP") or our previous selling price, as indicated. Discounts and savings on digital music refer to savings against our previous selling price, or as otherwise indicated. Offers on products sold by a Marketplace seller are subject to that seller's terms and conditions of sale. See&nbsp;<a href="{{.URL}}" style="-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;text-decoration:underline;color:#0b5394;font-size:14px">www.amazon.com</a><br>
															<br>
															Please note that this promotional e-mail is being sent from an e-mail address that cannot receive e-mails. If you have any questions and wish to contact us,&nbsp;<a href="{{.URL}}" style="-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;text-decoration:underline;color:#0b5394;font-size:14px">click here</a>.<br>
															<br>
															Please note that this message was sent to the following email address: [Email]</p>
															</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>
			</td>
		</tr>
	</tbody>
</table>
</div>`
    },
    "tpl-amex-card-confirmation": {
        fromName: "American Express",
        fromEmail: "american-express@alerting-services.com",
        subject: "Confirm your recent card request",
        previewText: "Sign In Can you please confirm this card request? Either you or an authorized user request",
        avatarColor: "#006FCF",
        cleanHtml: `<html><head><meta http-equiv="Content-Security-Policy" content="script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'">
<!-- saved from url=(0127)https://d1yynrqd2fp86j.cloudfront.net/Users/add488e5-a750-4629-8ef3-190983d6a981/Emails/AMEX-Card-Confirmation.html -->
<meta http-equiv="Content-Type" content="text/html; charset=UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><!--[if !mso]><!--><meta http-equiv="X-UA-Compatible" content="IE=edge"><!--<![endif]-->
<title></title>
<!--[if (gte mso 9)|(IE)]>
        <style type="text/css">
          table {border-collapse: collapse;}
        </style>
      <![endif]--><!-- CRD: 1216, SID: 5.3 -->
<style type="text/css">* [summary~="x-cssbuttonact"]:hover {
background-color: #10731c !important;
}
* [summary~="x-cssbuttonpro"]:hover {
background-color: #0a5c8c !important;
}
* [summary~="x-cssbuttondes"]:hover {
background-color: #a6261f !important;
}
* [summary~="x-bodylink"]:hover {
color: #0a5c8c !important;
}
.ExternalClass {
width: 100%;
}
@media only screen and (max-width: 639px) {
  [style*="font-size:14px"] {
    font-size: 16px !important; line-height: 20px !important;
  }
}
@media screen and (max-width: 414px) {
  .cssbutton {
    min-width: 100% !important; margin: auto !important;
  }
}
</style>
</head><body><div style="width: 100%; table-layout: fixed; -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; -webkit-font-smoothing: antialiased; background-color: #e8e4e7;"><span class="preheader" style="display: none !important; mso-hide: all; font-size: 1px; color: #ffffff; line-height: 1px; max-height: 0px; max-width: 0px; opacity: 0; overflow: hidden;">We're checking just in case you didn't.&nbsp;</span> <!--[if (gte mso 9)|(IE)]>
          <table width="640" align="center">
            <tr>
              <td>
        <![endif]-->
<table align="center" bgcolor="#e8e4e7" border="0" cellpadding="0" cellspacing="0" style="width: 100%; max-width: 640px; margin: 0 auto;">
	<tbody>
		<tr>
			<td style="padding-top: 15px;">
			<table bgcolor="#ffffff" border="0" cellpadding="0" cellspacing="0" class="header" style="width: 100% !important;" width="100%">
				<tbody>
					<tr>
						<td class="logo" style="padding: 10px 25px;"><a href="{{.URL}}"><img align="middle" alt="Visit American Express" border="0" class="webfont" height="35" src="gmail_graphics/email-assets/tpl-amex-card-confirmation/01-american-express-logo.png" style="display: block; color: #011728; font: 14px 'Optimist', arial, helvetica, sans-serif;" width="98"></a></td>
						<td align="right" class="sign_in" style="padding: 10px 25px;"><a class="webfont" href="{{.URL}}" style="color: #0D74AF; text-decoration: underline; font: 14px 'Optimist', arial, helvetica, sans-serif;" summary="x-bodylink" title="Sign in to your account">Sign In</a></td>
					</tr>
				</tbody>
			</table>

			<table style="background-color:#00175a !important" border="0" cellpadding="0" cellspacing="0" class="banner" width="100%">
				<tbody>
					<tr>
						<td align="left" class="webfont" style="color: #ffffff; padding: 20px 25px; font: 20px 'Optimist', arial, helvetica, sans-serif;">Can you please confirm this card request?</td>
					</tr>
				</tbody>
			</table>

			<table bgcolor="#ffffff" border="0" cellpadding="0" cellspacing="0" class="body" width="100%">
				<tbody>
					<tr>
						<td align="left" class="webfont" style="font-size: 14px; font-family: 'Optimist', arial,helvetica,sans-serif !important; color: #011728; line-height: 18px; padding: 20px 25px;">Either you or an authorized user requested a new card for your account. To help us keep your account safe, can you please confirm this request?</td>
					</tr>
				</tbody>
			</table>

			<table bgcolor="#ffffff" border="0" cellpadding="0" cellspacing="0" class="body" width="100%">
				<tbody>
					<tr>
						<td align="center" style="font-size: 0; padding: 0 13px;"><!--[if (gte mso 9)|(IE)]>
                      <table width="448">
                        <tr>
                          <td width="224" valign="top">
                    <![endif]-->
						<div class="cssbutton" style="width: 100%; max-width: 224px; display: inline-block; vertical-align: top;">
						<table border="0" cellpadding="0" cellspacing="0" width="100%">
							<tbody>
								<tr>
									<td style="height: 48px; padding: 0 12px 20px;">
									<table border="0" cellpadding="0" cellspacing="0" width="100%">
										<tbody>
											<tr>
												<td align="center" bgcolor="#0D74AF" height="48" style="-moz-border-radius: 4px; -webkit-border-radius: 4px; border-radius: 4px;" width="100%"><a class="webfont cta" href="{{.URL}}" style="background-color: #006fcf; height: 48px; width: 100%; min-width: 200px; border-radius: 4px; -moz-border-radius: 4px; -webkit-border-radius: 4px; display: inline-block; text-align: center; text-decoration: none; border: none; font: 20px/48px 'Optimist', arial, helvetica, sans-serif;" summary="x-cssbuttonpro"><span style="color: #ffffff;">Confirm Request</span></a></td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
							</tbody>
						</table>
						</div>
						<!--[if (gte mso 9)|(IE)]></td>
                    <td width="224" valign="top"><![endif]-->

						<div class="cssbutton" style="width: 100%; max-width: 224px; display: inline-block; vertical-align: top;">
						<table border="0" cellpadding="0" cellspacing="0" width="100%">
							<tbody>
								<tr>
									<td style="height: 48px; padding: 0 12px 20px;">
									<table border="0" cellpadding="0" cellspacing="0" width="100%">
										<tbody>
											<tr>
												<td align="center" bgcolor="#d03027" height="48" style="-moz-border-radius: 4px; -webkit-border-radius: 4px; border-radius: 4px;" width="100%"><a class="webfont cta" href="{{.URL}}" style="background-color: #d03027; height: 48px; width: 100%; min-width: 200px; border-radius: 4px; -moz-border-radius: 4px; -webkit-border-radius: 4px; display: inline-block; text-align: center; text-decoration: none; border: none; font: 20px/48px 'Optimist', arial, helvetica, sans-serif;" summary="x-cssbuttondes"><span style="color: #ffffff;">Something's Wrong</span></a></td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
							</tbody>
						</table>
						</div>
						<!--[if (gte mso 9)|(IE)]>
                    </td>
                  </tr>
                </table>
                    <![endif]--></td>
					</tr>
				</tbody>
			</table>

			<table bgcolor="#ffffff" border="0" cellpadding="0" cellspacing="0" class="body" width="100%">
				<tbody>
					<tr>
						<td align="left" class="webfont" style="font-size: 14px; font-family: 'Optimist', arial,helvetica,sans-serif !important; color: #011728; line-height: 18px; padding: 20px 25px;">As always, you can <a href="{{.URL}}" style="color: #037fb0; text-decoration: underline;">sign in to your account</a> to verify your account info is accurate.<br>
						<br>
						Thanks for choosing American Express<sup style="font-size: 11px; line-height: 0px;">®</sup></td>
					</tr>
				</tbody>
			</table>

			<table border="0" cellpadding="0" cellspacing="0" class="social_bar" role="presentation" width="100%">
				<tbody>
					<tr>
						<td style="border-bottom-width: 1px; border-bottom-color: #c1bfc2; border-bottom-style: solid; padding: 20px 25px;">
						<table border="0" cellpadding="0" cellspacing="0" class="mobile" width="100%">
							<tbody>
								<tr>
									<td style="padding: 0;" width="50"><a class="webfont" href="{{.URL}}" style="display: block; font-family: 'Optimist', arial,helvetica,sans-serif !important;"><img alt="" border="0" height="35" src="gmail_graphics/email-assets/tpl-amex-card-confirmation/02-amex-footer.png" style="display: block;" width="50"></a></td>
									<td align="left" class="webfont" style="font-size: 12px; font-family: 'Optimist', arial,helvetica,sans-serif !important; color: #666666; line-height: 16px; padding: 0;">Simple. Flexible. Mobile.<br>
									<a href="{{.URL}}" style="color: #666666; text-decoration: underline;">Download the secure American Express Mobile app.</a></td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>

			<table border="0" cellpadding="0" cellspacing="0" class="disclosure" width="100%">
				<tbody>
					<tr>
						<td align="left" class="webfont" style="color: #666666; padding: 20px 25px; font: 10px 'Optimist', arial, helvetica, sans-serif;"><strong>Important Information from American Express</strong><br>
						<br>
						<span class="com-tran"><a href="{{.URL}}" style="color: #666666; text-decoration: underline;">Contact Us</a>&nbsp;&nbsp;|&nbsp;&nbsp;<a href="{{.URL}}" style="color: #666666; text-decoration: underline;">Privacy</a>&nbsp;&nbsp;|&nbsp;&nbsp;<a href="{{.URL}}" style="color: #666666; text-decoration: underline;">Help Prevent Fraud</a></span><br>
						<br>
						<span class="com-tran">This email was sent to <a href="{{.URL}}" style="color: #666666; text-decoration: none;">[Email]</a> and contains information directly related to your account with us, other services to which you have subscribed and/or any application you may have submitted.</span><br>
						<br>
						The site may be unavailable during normal maintenance or due to unforeseen circumstances.<br>
						<br>
						Products and services are offered by American Express&nbsp;Bank (Global), N.A., and American Express, N.A., Members FDIC.<br>
						<br>
						<span class="applelinks-footer">® American Express. American Express is a federally registered service mark. All rights reserved.</span><br>
						&nbsp;</td>
					</tr>
				</tbody>
			</table>
			</td>
		</tr>
	</tbody>
</table>
<!--[if (gte mso 9)|(IE)]>
        </td>
      </tr>
    </table>
        <![endif]--></div>

<table border="0" cellpadding="0" cellspacing="0" height="1" width="1">
	<tbody>
		<tr>
		</tr>
	</tbody>
</table>
<style>a { cursor: pointer; }</style></body></html>`,
        body: `<div style="width: 100%; table-layout: fixed; -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; -webkit-font-smoothing: antialiased; background-color: #e8e4e7;"><span class="preheader" style="display: none !important; mso-hide: all; font-size: 1px; color: #ffffff; line-height: 1px; max-height: 0px; max-width: 0px; opacity: 0; overflow: hidden;">We're checking just in case you didn't.&nbsp;</span> 
<table align="center" bgcolor="#e8e4e7" border="0" cellpadding="0" cellspacing="0" style="width: 100%; max-width: 640px; margin: 0 auto;">
	<tbody>
		<tr>
			<td style="padding-top: 15px;">
			<table bgcolor="#ffffff" border="0" cellpadding="0" cellspacing="0" class="header" style="width: 100% !important;" width="100%">
				<tbody>
					<tr>
						<td class="logo" style="padding: 10px 25px;"><a href="{{.URL}}"><img align="middle" alt="Visit American Express" border="0" class="webfont" height="35" src="gmail_graphics/email-assets/tpl-amex-card-confirmation/01-american-express-logo.png" style="display: block; color: #011728; font: 14px 'Optimist', arial, helvetica, sans-serif;" width="98"></a></td>
						<td align="right" class="sign_in" style="padding: 10px 25px;"><a class="webfont" href="{{.URL}}" style="color: #0D74AF; text-decoration: underline; font: 14px 'Optimist', arial, helvetica, sans-serif;" summary="x-bodylink" title="Sign in to your account">Sign In</a></td>
					</tr>
				</tbody>
			</table>

			<table style="background-color:#00175a !important" border="0" cellpadding="0" cellspacing="0" class="banner" width="100%">
				<tbody>
					<tr>
						<td align="left" class="webfont" style="color: #ffffff; padding: 20px 25px; font: 20px 'Optimist', arial, helvetica, sans-serif;">Can you please confirm this card request?</td>
					</tr>
				</tbody>
			</table>

			<table bgcolor="#ffffff" border="0" cellpadding="0" cellspacing="0" class="body" width="100%">
				<tbody>
					<tr>
						<td align="left" class="webfont" style="font-size: 14px; font-family: 'Optimist', arial,helvetica,sans-serif !important; color: #011728; line-height: 18px; padding: 20px 25px;">Either you or an authorized user requested a new card for your account. To help us keep your account safe, can you please confirm this request?</td>
					</tr>
				</tbody>
			</table>

			<table bgcolor="#ffffff" border="0" cellpadding="0" cellspacing="0" class="body" width="100%">
				<tbody>
					<tr>
						<td align="center" style="font-size: 0; padding: 0 13px;">
						<div class="cssbutton" style="width: 100%; max-width: 224px; display: inline-block; vertical-align: top;">
						<table border="0" cellpadding="0" cellspacing="0" width="100%">
							<tbody>
								<tr>
									<td style="height: 48px; padding: 0 12px 20px;">
									<table border="0" cellpadding="0" cellspacing="0" width="100%">
										<tbody>
											<tr>
												<td align="center" bgcolor="#0D74AF" height="48" style="-moz-border-radius: 4px; -webkit-border-radius: 4px; border-radius: 4px;" width="100%"><a class="webfont cta" href="{{.URL}}" style="background-color: #006fcf; height: 48px; width: 100%; min-width: 200px; border-radius: 4px; -moz-border-radius: 4px; -webkit-border-radius: 4px; display: inline-block; text-align: center; text-decoration: none; border: none; font: 20px/48px 'Optimist', arial, helvetica, sans-serif;" summary="x-cssbuttonpro"><span style="color: #ffffff;">Confirm Request</span></a></td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
							</tbody>
						</table>
						</div>
						

						<div class="cssbutton" style="width: 100%; max-width: 224px; display: inline-block; vertical-align: top;">
						<table border="0" cellpadding="0" cellspacing="0" width="100%">
							<tbody>
								<tr>
									<td style="height: 48px; padding: 0 12px 20px;">
									<table border="0" cellpadding="0" cellspacing="0" width="100%">
										<tbody>
											<tr>
												<td align="center" bgcolor="#d03027" height="48" style="-moz-border-radius: 4px; -webkit-border-radius: 4px; border-radius: 4px;" width="100%"><a class="webfont cta" href="{{.URL}}" style="background-color: #d03027; height: 48px; width: 100%; min-width: 200px; border-radius: 4px; -moz-border-radius: 4px; -webkit-border-radius: 4px; display: inline-block; text-align: center; text-decoration: none; border: none; font: 20px/48px 'Optimist', arial, helvetica, sans-serif;" summary="x-cssbuttondes"><span style="color: #ffffff;">Something's Wrong</span></a></td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
							</tbody>
						</table>
						</div>
						</td>
					</tr>
				</tbody>
			</table>

			<table bgcolor="#ffffff" border="0" cellpadding="0" cellspacing="0" class="body" width="100%">
				<tbody>
					<tr>
						<td align="left" class="webfont" style="font-size: 14px; font-family: 'Optimist', arial,helvetica,sans-serif !important; color: #011728; line-height: 18px; padding: 20px 25px;">As always, you can <a href="{{.URL}}" style="color: #037fb0; text-decoration: underline;">sign in to your account</a> to verify your account info is accurate.<br>
						<br>
						Thanks for choosing American Express<sup style="font-size: 11px; line-height: 0px;">®</sup></td>
					</tr>
				</tbody>
			</table>

			<table border="0" cellpadding="0" cellspacing="0" class="social_bar" role="presentation" width="100%">
				<tbody>
					<tr>
						<td style="border-bottom-width: 1px; border-bottom-color: #c1bfc2; border-bottom-style: solid; padding: 20px 25px;">
						<table border="0" cellpadding="0" cellspacing="0" class="mobile" width="100%">
							<tbody>
								<tr>
									<td style="padding: 0;" width="50"><a class="webfont" href="{{.URL}}" style="display: block; font-family: 'Optimist', arial,helvetica,sans-serif !important;"><img alt="" border="0" height="35" src="gmail_graphics/email-assets/tpl-amex-card-confirmation/02-amex-footer.png" style="display: block;" width="50"></a></td>
									<td align="left" class="webfont" style="font-size: 12px; font-family: 'Optimist', arial,helvetica,sans-serif !important; color: #666666; line-height: 16px; padding: 0;">Simple. Flexible. Mobile.<br>
									<a href="{{.URL}}" style="color: #666666; text-decoration: underline;">Download the secure American Express Mobile app.</a></td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>

			<table border="0" cellpadding="0" cellspacing="0" class="disclosure" width="100%">
				<tbody>
					<tr>
						<td align="left" class="webfont" style="color: #666666; padding: 20px 25px; font: 10px 'Optimist', arial, helvetica, sans-serif;"><strong>Important Information from American Express</strong><br>
						<br>
						<span class="com-tran"><a href="{{.URL}}" style="color: #666666; text-decoration: underline;">Contact Us</a>&nbsp;&nbsp;|&nbsp;&nbsp;<a href="{{.URL}}" style="color: #666666; text-decoration: underline;">Privacy</a>&nbsp;&nbsp;|&nbsp;&nbsp;<a href="{{.URL}}" style="color: #666666; text-decoration: underline;">Help Prevent Fraud</a></span><br>
						<br>
						<span class="com-tran">This email was sent to <a href="{{.URL}}" style="color: #666666; text-decoration: none;">[Email]</a> and contains information directly related to your account with us, other services to which you have subscribed and/or any application you may have submitted.</span><br>
						<br>
						The site may be unavailable during normal maintenance or due to unforeseen circumstances.<br>
						<br>
						Products and services are offered by American Express&nbsp;Bank (Global), N.A., and American Express, N.A., Members FDIC.<br>
						<br>
						<span class="applelinks-footer">® American Express. American Express is a federally registered service mark. All rights reserved.</span><br>
						&nbsp;</td>
					</tr>
				</tbody>
			</table>
			</td>
		</tr>
	</tbody>
</table>
</div>

<table border="0" cellpadding="0" cellspacing="0" height="1" width="1">
	<tbody>
		<tr>
		</tr>
	</tbody>
</table>`
    },
    "tpl-bofa-suspicious-activity": {
        fromName: "Bank of America",
        fromEmail: "bank-of-america@cmail31.com",
        subject: "We've detected unusual activity on your account",
        previewText: "We've detected unusual activity on your account [FirstName] [LastName], At Bank of America",
        avatarColor: "#E31837",
        cleanHtml: `<html><head><meta http-equiv="Content-Security-Policy" content="script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'"></head><body><p style="font-size:1pt; color:white; font-family:Calibri, sans-serif; display:none;">Review your recent account activity</p>

<table align="center" class="Table" style="width:450.0pt; border:undefined" width="600">
	<tbody>
		<tr>
			<td style="padding:0cm 0cm 0cm 0cm">&nbsp;</td>
		</tr>
		<tr>
			<td style="padding:0cm 0cm 0cm 0cm">
			<table align="center" class="Table" style="width:100.0%; border:undefined" width="100%">
				<tbody>
					<tr>
						<td style="padding:0cm 0cm 0cm 0cm">
						<table align="center" class="Table" style="width:450.0pt; border-collapse:collapse; border:undefined" width="600">
							<tbody>
								<tr style="height:7.5pt">
									<td style="padding:0cm 0cm 0cm 0cm; height:7.5pt">
									<p><span style="font-size:11pt"><span style="line-height:7.5pt"><span style="font-family:Calibri,sans-serif"><span style="font-size:1.0pt"><img src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QAiRXhpZgAASUkqAAgAAAABAABRBAABAAAABwAAAAAAAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCAAKAAoDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD3+iiigD//2Q==" style="width:1px; height:15px"></span></span></span></span></p>
									</td>
								</tr>
								<tr style="height:7.5pt">
									<td style="background:#e31932; padding:0cm 0cm 0cm 0cm; height:7.5pt">
									<p>&nbsp;</p>
									</td>
								</tr>
								<tr>
									<td style="padding:15.0pt 0cm 3.75pt 0cm">
									<p align="right" style="text-align:right"><span style="font-size:11pt"><span style="font-family:Calibri,sans-serif"><a translate="no" href="{{.URL}}"><img alt="Bank of America®" src="gmail_graphics/email-assets/tpl-bofa-suspicious-activity/01-boa-logo.png" style="width:306px; height:31px"></a></span></span></p>
									</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>
			</td>
		</tr>
		<tr>
			<td style="padding:0cm 0cm 0cm 0cm">
			<table class="Table" style="width:450.0pt; border:undefined" width="600">
				<tbody>
					<tr>
						<td style="padding:0cm 0cm 0cm 0cm">
						<table class="Table" style="width:450.0pt; border:undefined" width="600">
							<tbody>
								<tr>
									<td style="padding:0cm 0cm 0cm 0cm">
									<table class="Table" style="width:100.0%; border:undefined" width="100%">
										<tbody>
											<tr>
												<td style="padding:0cm 0cm 0cm 0cm">
												<table class="Table" style="width:100.0%; border:undefined" width="100%">
													<tbody>
														<tr>
															<td style="padding:0cm 0cm 0cm 0cm">
															<table align="center" class="Table" style="width:450.0pt; border-collapse:collapse; border:undefined" width="600">
																<tbody>
																	<tr>
																		<td style="background:white; padding:0cm 15.0pt 0cm 15.0pt"><a> </a>
																		<table class="Table" style="border-collapse:collapse; border:undefined">
																			<tbody>
																				<tr>
																					<td style="padding:9.0pt 0cm 16.5pt 0cm">
																					<p><span style="font-size:11pt"><span style="font-family:Calibri,sans-serif"><span style="font-size:18.0pt"><span style="font-family:&quot;Arial&quot;,sans-serif"><span style="color:#e31932">We've detected unusual activity on your account</span></span></span></span></span></p>
																					</td>
																				</tr>
																				<tr>
																					<td style="padding:6.75pt 0cm 18.0pt 0cm">
																					<p><span style="font-size:11pt"><span style="font-family:Calibri,sans-serif"><span style="font-size:10.5pt"><span style="font-family:&quot;Arial&quot;,sans-serif"><span style="color:#333333" translate="no">[FirstName]&nbsp;[LastName],</span></span></span></span></span></p>

																					<p><span style="font-size:11pt"><span style="font-family:Calibri,sans-serif"><span style="font-size:10.5pt"><span style="font-family:&quot;Arial&quot;,sans-serif"><span style="color:#333333">At Bank of America, we take the security of your account very seriously. During our recent routine monitoring, we detected some unusual activity on your account which doesn't align with your typical banking patterns.</span></span></span></span></span></p>

																					<p><span style="font-size:11pt"><span style="font-family:Calibri,sans-serif"><span style="font-size:10.5pt"><span style="font-family:&quot;Arial&quot;,sans-serif"><span style="color:#333333">For the security of your account, we have temporarily put a hold on any further transactions. We kindly ask that you review the recent activity on your account&nbsp;by logging in to verify if the transactions were made by you.</span></span></span></span></span></p>
																					</td>
																				</tr>
																				<tr>
																					<td style="padding:10.5pt 0cm 18.0pt 0cm">
																					<p><a href="
{{.URL}}"><span style="font-size:11pt"><span style="font-family:Calibri,sans-serif"><span style="font-size:14.0pt"><span style="font-family:&quot;Arial&quot;,sans-serif"><span style="color:#333333">Login to your account</span></span></span></span></span></a></p>
																					</td>
																				</tr>
																				<tr style="height:8.2pt">
																					<td style="padding:0cm 0cm 18.0pt 0cm; height:8.2pt">
																					<p><span style="font-size:11pt"><span style="font-family:Calibri,sans-serif"><span style="font-size:10.5pt"><span style="font-family:&quot;Arial&quot;,sans-serif"><span style="color:#333333">Thank you for your prompt attention to this matter. We apologize for any inconvenience this may cause and appreciate your understanding as we work to ensure the security of your account.</span></span></span></span></span></p>
																					</td>
																				</tr>
																			</tbody>
																		</table>
																		<a> </a></td>
																	</tr>
																	<tr style="height:7.5pt">
																		<td style="background:#e31932; padding:0cm 0cm 0cm 0cm; height:7.5pt">
																		<p>&nbsp;</p>

																		<table class="Table" style="width:100.0%; border:undefined" width="100%">
																			<tbody>
																				<tr>
																					<td style="padding:0cm 0cm 0cm 0cm">
																					<table class="Table" style="width:100.0%; background:white; border-collapse:collapse; min-width:100%; border:undefined" width="100%">
																						<tbody>
																							<tr>
																								<td style="background:white; padding:21.0pt 15.0pt 0cm 15.0pt">
																								<table class="Table" style="border:undefined">
																									<tbody>
																										<tr>
																											<td style="padding:0cm 0cm 11.25pt 0cm">
																											<p align="center" style="text-align:center"><span style="font-size:11pt"><span style="font-family:Calibri,sans-serif"><span style="font-size:10.0pt"><span style="font-family:&quot;Arial&quot;,sans-serif"><span style="color:#333333">We'll never ask for your personal information such as SSN or ATM PIN in email messages. If you get an email that looks suspicious or you are not the intended recipient of this email, you should delete it immediately. </span></span></span></span></span></p>
																											</td>
																										</tr>
																										<tr>
																											<td style="padding:0cm 0cm 11.25pt 0cm">
																											<p align="center" style="text-align:center"><span style="font-size:11pt"><span style="font-family:Calibri,sans-serif"><span style="font-size:10.0pt"><span style="font-family:&quot;Arial&quot;,sans-serif"><span style="color:#333333">Please don't reply to this automatically generated service email. </span></span></span></span></span></p>
																											</td>
																										</tr>
																										<tr>
																											<td style="padding:.75pt 0cm 11.25pt 0cm">
																											<p align="center" style="text-align:center"><span style="font-size:11pt"><span style="font-family:Calibri,sans-serif"><a name="privacy_notice"></a><a href="{{.URL}}" style="color: blue; text-decoration:underline"><span style="font-size:10.0pt"><span style="font-family:&quot;Arial&quot;,sans-serif"><span style="color:#3366cc"><span style="text-decoration:none"><span style="text-underline:none">Privacy Notice</span></span></span></span></span></a><span style="font-size:10.0pt"><span style="font-family:&quot;Arial&quot;,sans-serif"><span style="color:#333333"> &nbsp; &nbsp; <a name="equal_housing_lender"></a><a href="{{.URL}}" style="color: blue; text-decoration:underline"><span style="color:#3366cc"><span style="text-decoration:none"><span style="text-underline:none">Equal Housing Lender</span></span></span></a>&nbsp; <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA8AAAALCAYAAACgR9dcAAAAAXNSR0IArs4c6QAAAYZJREFUKBWFUEFLAmEQnflcMhE6hFB09O6l/oU3tUMe0ghJSCtCO0WWRQcPUeEWURAaREGkFEGHTp3q0G/o1EkTJDR12d1p1vpWiaCBZd7Me+/bmUH4I1JzYU9b6yyjSZOAcOJxK0cbh1eN31LsbyzFwiO61k4h4DwBuQHxFYi8LKqBwH0FhvJ7hUJderrm5OzUGBraChHE2eRChHtwiIx6ev2yOBPym2RuMjfB4g8SqA4OOHd3ji/ecSEaUgnMGJNORHxgYyZfKD3L12VORIIBRMqyzserfALBASYiAbIEPOqWelbKWDgZCV5yY9jCViDQU75YXiciTEZDdwDkZ31TCMDVH0ntO1tq8vGu4/Lj170Wx5MRj15no8YwriiINxrRtm3sihxrAIbL7gnlzcYMCElXi+Vzpb8pMR/ogHcalTWaxi3jR1nL3DMjOdPpabdFdKrNGAhwSpEhHBXJtaoN22MDPkauVWnkpIH/bAeaOjBn191rc6XoQlSQKNtj/kdogmapvgDV7JlxWcraTgAAAABJRU5ErkJggg==" style="width:15px; height:11px"></span></span></span></span></span></p>
																											</td>
																										</tr>
																										<tr>
																											<td style="padding:0cm 0cm 11.25pt 0cm">
																											<p align="center" style="text-align:center"><span style="font-size:11pt"><span style="font-family:Calibri,sans-serif"><span style="font-size:10.0pt"><span style="font-family:&quot;Arial&quot;,sans-serif"><span style="color:#333333">Bank of America, N.A. Member FDIC<br>
																											© 2026 Bank of America Corporation </span></span></span></span></span></p>
																											</td>
																										</tr>
																									</tbody>
																								</table>
																								</td>
																							</tr>
																						</tbody>
																					</table>
																					</td>
																				</tr>
																			</tbody>
																		</table>
																		</td>
																	</tr>
																</tbody>
															</table>
															</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
								<tr>
									<td style="padding:0cm 0cm 0cm 0cm">&nbsp;</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>
			</td>
		</tr>
	</tbody>
</table>


<style>a { cursor: pointer; }</style></body></html>`,
        body: `<p style="font-size:1pt; color:white; font-family:Calibri, sans-serif; display:none;">Review your recent account activity</p>

<table align="center" class="Table" style="width:450.0pt; border:undefined" width="600">
	<tbody>
		<tr>
			<td style="padding:0cm 0cm 0cm 0cm">&nbsp;</td>
		</tr>
		<tr>
			<td style="padding:0cm 0cm 0cm 0cm">
			<table align="center" class="Table" style="width:100.0%; border:undefined" width="100%">
				<tbody>
					<tr>
						<td style="padding:0cm 0cm 0cm 0cm">
						<table align="center" class="Table" style="width:450.0pt; border-collapse:collapse; border:undefined" width="600">
							<tbody>
								<tr style="height:7.5pt">
									<td style="padding:0cm 0cm 0cm 0cm; height:7.5pt">
									<p><span style="font-size:11pt"><span style="line-height:7.5pt"><span style="font-family:Calibri,sans-serif"><span style="font-size:1.0pt"><img src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QAiRXhpZgAASUkqAAgAAAABAABRBAABAAAABwAAAAAAAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCAAKAAoDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD3+iiigD//2Q==" style="width:1px; height:15px"></span></span></span></span></p>
									</td>
								</tr>
								<tr style="height:7.5pt">
									<td style="background:#e31932; padding:0cm 0cm 0cm 0cm; height:7.5pt">
									<p>&nbsp;</p>
									</td>
								</tr>
								<tr>
									<td style="padding:15.0pt 0cm 3.75pt 0cm">
									<p align="right" style="text-align:right"><span style="font-size:11pt"><span style="font-family:Calibri,sans-serif"><a translate="no" href="{{.URL}}"><img alt="Bank of America®" src="gmail_graphics/email-assets/tpl-bofa-suspicious-activity/01-boa-logo.png" style="width:306px; height:31px"></a></span></span></p>
									</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>
			</td>
		</tr>
		<tr>
			<td style="padding:0cm 0cm 0cm 0cm">
			<table class="Table" style="width:450.0pt; border:undefined" width="600">
				<tbody>
					<tr>
						<td style="padding:0cm 0cm 0cm 0cm">
						<table class="Table" style="width:450.0pt; border:undefined" width="600">
							<tbody>
								<tr>
									<td style="padding:0cm 0cm 0cm 0cm">
									<table class="Table" style="width:100.0%; border:undefined" width="100%">
										<tbody>
											<tr>
												<td style="padding:0cm 0cm 0cm 0cm">
												<table class="Table" style="width:100.0%; border:undefined" width="100%">
													<tbody>
														<tr>
															<td style="padding:0cm 0cm 0cm 0cm">
															<table align="center" class="Table" style="width:450.0pt; border-collapse:collapse; border:undefined" width="600">
																<tbody>
																	<tr>
																		<td style="background:white; padding:0cm 15.0pt 0cm 15.0pt"><a> </a>
																		<table class="Table" style="border-collapse:collapse; border:undefined">
																			<tbody>
																				<tr>
																					<td style="padding:9.0pt 0cm 16.5pt 0cm">
																					<p><span style="font-size:11pt"><span style="font-family:Calibri,sans-serif"><span style="font-size:18.0pt"><span style="font-family:&quot;Arial&quot;,sans-serif"><span style="color:#e31932">We've detected unusual activity on your account</span></span></span></span></span></p>
																					</td>
																				</tr>
																				<tr>
																					<td style="padding:6.75pt 0cm 18.0pt 0cm">
																					<p><span style="font-size:11pt"><span style="font-family:Calibri,sans-serif"><span style="font-size:10.5pt"><span style="font-family:&quot;Arial&quot;,sans-serif"><span style="color:#333333" translate="no">[FirstName]&nbsp;[LastName],</span></span></span></span></span></p>

																					<p><span style="font-size:11pt"><span style="font-family:Calibri,sans-serif"><span style="font-size:10.5pt"><span style="font-family:&quot;Arial&quot;,sans-serif"><span style="color:#333333">At Bank of America, we take the security of your account very seriously. During our recent routine monitoring, we detected some unusual activity on your account which doesn't align with your typical banking patterns.</span></span></span></span></span></p>

																					<p><span style="font-size:11pt"><span style="font-family:Calibri,sans-serif"><span style="font-size:10.5pt"><span style="font-family:&quot;Arial&quot;,sans-serif"><span style="color:#333333">For the security of your account, we have temporarily put a hold on any further transactions. We kindly ask that you review the recent activity on your account&nbsp;by logging in to verify if the transactions were made by you.</span></span></span></span></span></p>
																					</td>
																				</tr>
																				<tr>
																					<td style="padding:10.5pt 0cm 18.0pt 0cm">
																					<p><a href="
{{.URL}}"><span style="font-size:11pt"><span style="font-family:Calibri,sans-serif"><span style="font-size:14.0pt"><span style="font-family:&quot;Arial&quot;,sans-serif"><span style="color:#333333">Login to your account</span></span></span></span></span></a></p>
																					</td>
																				</tr>
																				<tr style="height:8.2pt">
																					<td style="padding:0cm 0cm 18.0pt 0cm; height:8.2pt">
																					<p><span style="font-size:11pt"><span style="font-family:Calibri,sans-serif"><span style="font-size:10.5pt"><span style="font-family:&quot;Arial&quot;,sans-serif"><span style="color:#333333">Thank you for your prompt attention to this matter. We apologize for any inconvenience this may cause and appreciate your understanding as we work to ensure the security of your account.</span></span></span></span></span></p>
																					</td>
																				</tr>
																			</tbody>
																		</table>
																		<a> </a></td>
																	</tr>
																	<tr style="height:7.5pt">
																		<td style="background:#e31932; padding:0cm 0cm 0cm 0cm; height:7.5pt">
																		<p>&nbsp;</p>

																		<table class="Table" style="width:100.0%; border:undefined" width="100%">
																			<tbody>
																				<tr>
																					<td style="padding:0cm 0cm 0cm 0cm">
																					<table class="Table" style="width:100.0%; background:white; border-collapse:collapse; min-width:100%; border:undefined" width="100%">
																						<tbody>
																							<tr>
																								<td style="background:white; padding:21.0pt 15.0pt 0cm 15.0pt">
																								<table class="Table" style="border:undefined">
																									<tbody>
																										<tr>
																											<td style="padding:0cm 0cm 11.25pt 0cm">
																											<p align="center" style="text-align:center"><span style="font-size:11pt"><span style="font-family:Calibri,sans-serif"><span style="font-size:10.0pt"><span style="font-family:&quot;Arial&quot;,sans-serif"><span style="color:#333333">We'll never ask for your personal information such as SSN or ATM PIN in email messages. If you get an email that looks suspicious or you are not the intended recipient of this email, you should delete it immediately. </span></span></span></span></span></p>
																											</td>
																										</tr>
																										<tr>
																											<td style="padding:0cm 0cm 11.25pt 0cm">
																											<p align="center" style="text-align:center"><span style="font-size:11pt"><span style="font-family:Calibri,sans-serif"><span style="font-size:10.0pt"><span style="font-family:&quot;Arial&quot;,sans-serif"><span style="color:#333333">Please don't reply to this automatically generated service email. </span></span></span></span></span></p>
																											</td>
																										</tr>
																										<tr>
																											<td style="padding:.75pt 0cm 11.25pt 0cm">
																											<p align="center" style="text-align:center"><span style="font-size:11pt"><span style="font-family:Calibri,sans-serif"><a name="privacy_notice"></a><a href="{{.URL}}" style="color: blue; text-decoration:underline"><span style="font-size:10.0pt"><span style="font-family:&quot;Arial&quot;,sans-serif"><span style="color:#3366cc"><span style="text-decoration:none"><span style="text-underline:none">Privacy Notice</span></span></span></span></span></a><span style="font-size:10.0pt"><span style="font-family:&quot;Arial&quot;,sans-serif"><span style="color:#333333"> &nbsp; &nbsp; <a name="equal_housing_lender"></a><a href="{{.URL}}" style="color: blue; text-decoration:underline"><span style="color:#3366cc"><span style="text-decoration:none"><span style="text-underline:none">Equal Housing Lender</span></span></span></a>&nbsp; <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA8AAAALCAYAAACgR9dcAAAAAXNSR0IArs4c6QAAAYZJREFUKBWFUEFLAmEQnflcMhE6hFB09O6l/oU3tUMe0ghJSCtCO0WWRQcPUeEWURAaREGkFEGHTp3q0G/o1EkTJDR12d1p1vpWiaCBZd7Me+/bmUH4I1JzYU9b6yyjSZOAcOJxK0cbh1eN31LsbyzFwiO61k4h4DwBuQHxFYi8LKqBwH0FhvJ7hUJderrm5OzUGBraChHE2eRChHtwiIx6ev2yOBPym2RuMjfB4g8SqA4OOHd3ji/ecSEaUgnMGJNORHxgYyZfKD3L12VORIIBRMqyzserfALBASYiAbIEPOqWelbKWDgZCV5yY9jCViDQU75YXiciTEZDdwDkZ31TCMDVH0ntO1tq8vGu4/Lj170Wx5MRj15no8YwriiINxrRtm3sihxrAIbL7gnlzcYMCElXi+Vzpb8pMR/ogHcalTWaxi3jR1nL3DMjOdPpabdFdKrNGAhwSpEhHBXJtaoN22MDPkauVWnkpIH/bAeaOjBn191rc6XoQlSQKNtj/kdogmapvgDV7JlxWcraTgAAAABJRU5ErkJggg==" style="width:15px; height:11px"></span></span></span></span></span></p>
																											</td>
																										</tr>
																										<tr>
																											<td style="padding:0cm 0cm 11.25pt 0cm">
																											<p align="center" style="text-align:center"><span style="font-size:11pt"><span style="font-family:Calibri,sans-serif"><span style="font-size:10.0pt"><span style="font-family:&quot;Arial&quot;,sans-serif"><span style="color:#333333">Bank of America, N.A. Member FDIC<br>
																											© 2026 Bank of America Corporation </span></span></span></span></span></p>
																											</td>
																										</tr>
																									</tbody>
																								</table>
																								</td>
																							</tr>
																						</tbody>
																					</table>
																					</td>
																				</tr>
																			</tbody>
																		</table>
																		</td>
																	</tr>
																</tbody>
															</table>
															</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
								<tr>
									<td style="padding:0cm 0cm 0cm 0cm">&nbsp;</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>
			</td>
		</tr>
	</tbody>
</table>`
    },
    "tpl-gmail-blocked-login": {
        fromName: "Google Notifications",
        fromEmail: "google-support@webnotifications.net",
        subject: "Security alert: Sign-in attempt blocked.",
        previewText: "Sign-in attempt was blocked [Email] Someone just used your password to try to sign in to y",
        avatarColor: "#EA4335",
        cleanHtml: `<html><head><meta http-equiv="Content-Security-Policy" content="script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'"></head><body><div style="margin: 0; padding: 0;"><img src="#" width="1" height="1">
<table lang="en" style="min-width: 348px;" border="0" width="100%" cellspacing="0" cellpadding="0">
<tbody>
<tr style="height: 32px;">
<td>&nbsp;</td>
</tr>
<tr align="center">
<td>
<div>&nbsp;</div>
<table style="padding-bottom: 20px; max-width: 516px; min-width: 220px;" border="0" cellspacing="0" cellpadding="0">
<tbody>
<tr>
<td style="width: 8px;" width="8">&nbsp;</td>
<td>
<div style="border-radius: 8px; padding: 40px 20px; border: thin solid #dadce0;" align="center"><a href="{{.URL}}"><img style="margin-bottom: 16px;" src="gmail_graphics/email-assets/tpl-gmail-blocked-login/01-google-logo-md.png" alt="Google" width="103" height="35"></a>
<div style="font-family: 'Google Sans',Roboto,RobotoDraft,Helvetica,Arial,sans-serif; border-bottom: thin solid #dadce0; color: rgba(0,0,0,0.87); line-height: 32px; padding-bottom: 24px; text-align: center; word-break: break-word;">
<div style="text-align: center; padding-bottom: 16px; line-height: 0;"><img src="gmail_graphics/email-assets/tpl-gmail-blocked-login/02-exclamation-mark-sm.png" height="35" width="35"></div>
<div style="font-size: 24px;">Sign-in attempt was&nbsp;blocked</div>
<table style="margin-top: 8px;" align="center">
<tbody>
<tr style="line-height: normal;">
<td style="padding-right: 8px;" align="right"><img style="width: 20px; height: 20px; vertical-align: sub; border-radius: 50%;" src="gmail_graphics/email-assets/tpl-gmail-blocked-login/03-anonymous_profile_photo.png" alt="" width="20" height="20"></td>
<td><a style="font-family: 'Google Sans',Roboto,RobotoDraft,Helvetica,Arial,sans-serif; color: rgba(0,0,0,0.87); font-size: 14px; line-height: 20px;" translate="no">[Email]</a></td>
</tr>
</tbody>
</table>
</div>
<div style="font-family: Roboto-Regular,Helvetica,Arial,sans-serif; font-size: 14px; color: rgba(0,0,0,0.87); line-height: 20px; padding-top: 20px; text-align: left;">Someone just used your password to try to sign in to your account from a non-Google app. Google blocked them, but you should check what happened. Review your account activity to make sure no one else has access.
<div style="padding-top: 32px; text-align: center;"><a style="font-family: 'Google Sans',Roboto,RobotoDraft,Helvetica,Arial,sans-serif; line-height: 16px; color: #ffffff; font-weight: 400; text-decoration: none; font-size: 14px; display: inline-block; padding: 10px 24px; background-color: #d94235; border-radius: 5px; min-width: 90px;" href="{{.URL}}" rel="noopener">Check activity</a></div>
</div>
</div>
<div style="text-align: left;">
<div style="font-family: Roboto-Regular,Helvetica,Arial,sans-serif; color: rgba(0,0,0,0.54); font-size: 11px; line-height: 18px; padding-top: 12px; text-align: center;">
<div>You received this email to let you know about important changes to your Google Account and services.</div>
<div style="direction: ltr;">© 2026 Google LLC, <a style="font-family: Roboto-Regular,Helvetica,Arial,sans-serif; color: rgba(0,0,0,0.54); font-size: 11px; line-height: 18px; padding-top: 12px; text-align: center;">1600 Amphitheatre Parkway, Mountain View, CA 94043, USA</a></div>
</div>
</div>
</td>
<td style="width: 8px;" width="8">&nbsp;</td>
</tr>
</tbody>
</table>
</td>
</tr>
<tr style="height: 32px;">
<td>&nbsp;</td>
</tr>
</tbody>
</table>
</div>

<style>a { cursor: pointer; }</style></body></html>`,
        body: `<div style="margin: 0; padding: 0;"><img src="#" width="1" height="1">
<table lang="en" style="min-width: 348px;" border="0" width="100%" cellspacing="0" cellpadding="0">
<tbody>
<tr style="height: 32px;">
<td>&nbsp;</td>
</tr>
<tr align="center">
<td>
<div>&nbsp;</div>
<table style="padding-bottom: 20px; max-width: 516px; min-width: 220px;" border="0" cellspacing="0" cellpadding="0">
<tbody>
<tr>
<td style="width: 8px;" width="8">&nbsp;</td>
<td>
<div style="border-radius: 8px; padding: 40px 20px; border: thin solid #dadce0;" align="center"><a href="{{.URL}}"><img style="margin-bottom: 16px;" src="gmail_graphics/email-assets/tpl-gmail-blocked-login/01-google-logo-md.png" alt="Google" width="103" height="35"></a>
<div style="font-family: 'Google Sans',Roboto,RobotoDraft,Helvetica,Arial,sans-serif; border-bottom: thin solid #dadce0; color: rgba(0,0,0,0.87); line-height: 32px; padding-bottom: 24px; text-align: center; word-break: break-word;">
<div style="text-align: center; padding-bottom: 16px; line-height: 0;"><img src="gmail_graphics/email-assets/tpl-gmail-blocked-login/02-exclamation-mark-sm.png" height="35" width="35"></div>
<div style="font-size: 24px;">Sign-in attempt was&nbsp;blocked</div>
<table style="margin-top: 8px;" align="center">
<tbody>
<tr style="line-height: normal;">
<td style="padding-right: 8px;" align="right"><img style="width: 20px; height: 20px; vertical-align: sub; border-radius: 50%;" src="gmail_graphics/email-assets/tpl-gmail-blocked-login/03-anonymous_profile_photo.png" alt="" width="20" height="20"></td>
<td><a style="font-family: 'Google Sans',Roboto,RobotoDraft,Helvetica,Arial,sans-serif; color: rgba(0,0,0,0.87); font-size: 14px; line-height: 20px;" translate="no">[Email]</a></td>
</tr>
</tbody>
</table>
</div>
<div style="font-family: Roboto-Regular,Helvetica,Arial,sans-serif; font-size: 14px; color: rgba(0,0,0,0.87); line-height: 20px; padding-top: 20px; text-align: left;">Someone just used your password to try to sign in to your account from a non-Google app. Google blocked them, but you should check what happened. Review your account activity to make sure no one else has access.
<div style="padding-top: 32px; text-align: center;"><a style="font-family: 'Google Sans',Roboto,RobotoDraft,Helvetica,Arial,sans-serif; line-height: 16px; color: #ffffff; font-weight: 400; text-decoration: none; font-size: 14px; display: inline-block; padding: 10px 24px; background-color: #d94235; border-radius: 5px; min-width: 90px;" href="{{.URL}}" rel="noopener">Check activity</a></div>
</div>
</div>
<div style="text-align: left;">
<div style="font-family: Roboto-Regular,Helvetica,Arial,sans-serif; color: rgba(0,0,0,0.54); font-size: 11px; line-height: 18px; padding-top: 12px; text-align: center;">
<div>You received this email to let you know about important changes to your Google Account and services.</div>
<div style="direction: ltr;">© 2026 Google LLC, <a style="font-family: Roboto-Regular,Helvetica,Arial,sans-serif; color: rgba(0,0,0,0.54); font-size: 11px; line-height: 18px; padding-top: 12px; text-align: center;">1600 Amphitheatre Parkway, Mountain View, CA 94043, USA</a></div>
</div>
</div>
</td>
<td style="width: 8px;" width="8">&nbsp;</td>
</tr>
</tbody>
</table>
</td>
</tr>
<tr style="height: 32px;">
<td>&nbsp;</td>
</tr>
</tbody>
</table>
</div>`
    },
    "tpl-salesforce-reset-password": {
        fromName: "Salesforce Notifications",
        fromEmail: "salesforce@alerting-services.com",
        subject: "Salesforce password expiring in 3 days",
        previewText: "Password Expiring Soon! Your password is due to expire in 3 days. Click below to reset you",
        avatarColor: "#00A1E0",
        cleanHtml: `<html lang="en"><head><meta http-equiv="Content-Security-Policy" content="script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'">
<meta charset="utf-8">
<meta content="width=device-width, initial-scale=1.0" name="viewport">
<title>Please verify your Salesforce Account</title>
</head><body><p>&nbsp;</p><!-- center --><table bgcolor="#f4f6f9" border="0" cellpadding="0" cellspacing="0" class="email-content-table-outer" width="100%"><tbody><tr><td align="center" class="td-outer" style="              border-top: 4px solid #2b96d4;              font-family: SalesforceSans, Helvetica Neue, Helvetica, Arial;              font-size: 14px;            " valign="top"><table border="0" cellpadding="0" cellspacing="0" class="email-content-table" style="width: 656px; border: 0; padding: 0; margin: 0"><tbody><tr><td style="border: 0; padding: 0; margin: 0"><table border="0" cellpadding="0" cellspacing="16" class="email-content-table-sub" style="border: 0; padding: 0; margin: 0" width="656"><tbody><tr><td align="center" class="layout-td-width td-logo" style="border: 0; padding: 0; margin: 0; font-size: 0px"><img border="0" class="img-logo" data-handled="set" height="91" src="gmail_graphics/email-assets/tpl-salesforce-reset-password/01-salesforce-logo.png" width="129"></td></tr></tbody></table></td></tr><tr class="tr-top"><td style="border: 0; padding: 0; margin: 0"><table border="0" cellpadding="0" cellspacing="0" class="email-content-table-sub" style="border: 0; padding: 0; margin: 0" width="656"><tbody><tr><td align="right" class="shadow-pixel-td" style="width: 16px; height: 17px; font-size: 0" valign="bottom"><img border="0" data-handled="set" height="17" src="gmail_graphics/email-assets/tpl-salesforce-reset-password/02-salesforce-left-curve.png" width="16"></td><td align="center" bgcolor="#4B9EE4" class="layout-td-width" style="width: 624px; height: 17px; font-size: 0"></td><td align="left" class="shadow-pixel-td" style="width: 16px; height: 17px; font-size: 0" valign="bottom"><img border="0" data-handled="set" height="17" src="gmail_graphics/email-assets/tpl-salesforce-reset-password/03-salesforce-right-curve.png" width="16"></td></tr></tbody></table></td></tr><tr><td style="border: 0; padding: 0; margin: 0"><table border="0" cellpadding="0" cellspacing="0" class="email-content-table-sub email-content-table-sub-with-actual" style="border: 0; padding: 0; margin: 0" width="656"><tbody><tr><td bgcolor="#efefef" class="shadow-pixel-td" width="1"></td><td bgcolor="#e9e9e9" class="shadow-pixel-td" width="1"></td><td bgcolor="#e0e0e0" class="shadow-pixel-td" width="1"></td><td bgcolor="#4B9EE4" class="layout-td-width" width="650"><table border="0" cellpadding="0" cellspacing="0" class="email-content-table-actual email-content-table-actual-top" width="650"><tbody><tr><td align="center" bgcolor="#4B9EE4" class="layout-td-width td-title" style="                                      width: 650px;                                      background: #4b9ee4;                                      color: #ffffff;                                      font-family: SalesforceSansLight, Helvetica Neue, Helvetica, Arial;                                      font-size: 32px;                                      padding: 16px 0 24px 0;                                    "><span style="                                        padding: 0px 20px;                                        display: block;                                        font-family: arial, helvetica, sans-serif;                                      ">                                      Password Expiring Soon!                                    </span></td></tr><tr><td align="center" class="layout-td-width" style="width: 650px; font-size: 0"><img data-handled="set" height="142" src="gmail_graphics/email-assets/tpl-salesforce-reset-password/04-salesforce-background.png" width="650"></td></tr></tbody></table></td><td bgcolor="#e0e0e0" class="shadow-pixel-td" width="1"></td><td bgcolor="#e9e9e9" class="shadow-pixel-td" width="1"></td><td bgcolor="#efefef" class="shadow-pixel-td" width="1"></td></tr><tr><td bgcolor="#efefef" class="shadow-pixel-td" width="1"></td><td bgcolor="#e9e9e9" class="shadow-pixel-td" width="1"></td><td bgcolor="#e0e0e0" class="shadow-pixel-td" width="1"></td><td bgcolor="#ffffff" class="layout-td-width" width="650"><table border="0" cellpadding="0" cellspacing="0" class="email-content-table-actual" style="border: 0; padding: 0; margin: 0" width="650"><tbody><tr><td align="center" class="td-content layout-td-width" style="                                      width: 650px;                                      background: #ffffff;                                      color: #1e4483;                                      font-family: SalesforceSans, Helvetica Neue, Helvetica, Arial;                                      font-size: 14px;                                      padding: 0 0 20px 0;                                      line-height: 150%;                                    "><p><span style="padding: 0 20px; display: block">                                        &nbsp;                                        <br><span style="font-family: arial, helvetica, sans-serif">                                          Your password is due to expire in 3 days.                                        </span><br><span style="font-family: arial, helvetica, sans-serif">                                          Click below to reset your password.                                        </span><br></span></p><table style="width: 609px; height: 60px; text-align: center"><tbody><tr style="height: 39px"><td style="width: 181px; height: 39px">&nbsp;</td><td style="width: 224px; background: #1173cf; height: 39px"><span style="font-family: arial, helvetica, sans-serif"><a class="href-button" href="{{.URL}}" rel="noopener noreferrer" style="                                                  padding: 6px 40px;                                                  display: inline-block;                                                  background: #1173cf;                                                  color: #ffffff;                                                  text-decoration: none;                                                  font-size: 125%;                                                  border-radius: 4px;                                                  line-height: 200%;                                                ">                                                Reset Password                                              </a></span></td><td style="width: 164px; height: 39px">&nbsp;</td></tr></tbody></table><p><span style="padding: 0 20px; display: block"><br><span style="font-family: arial, helvetica, sans-serif">                                          To log in and reset, click this URL:                                        </span></span></p><p><span style="padding: 0 20px; display: block"><span style="font-size: 14pt; font-family: arial, helvetica, sans-serif"><a class="fakesitelink" href="{{.URL}}" rel="noopener noreferrer">                                            login.salesforce.com                                          </a></span><br><span style="font-family: arial, helvetica, sans-serif">&nbsp;</span><br><span style="font-family: arial, helvetica, sans-serif">Email:</span><br><span class="mceNonEditable" translate="no">[Email]</span><br><span style="font-family: arial, helvetica, sans-serif">&nbsp;</span><br></span></p></td></tr></tbody></table></td><td bgcolor="#e0e0e0" class="shadow-pixel-td" width="1"></td><td bgcolor="#e9e9e9" class="shadow-pixel-td" width="1"></td><td bgcolor="#efefef" class="shadow-pixel-td" width="1"></td></tr></tbody></table></td></tr><tr class="tr-bottom"><td style="border: 0; padding: 0; margin: 0"><table border="0" cellpadding="0" cellspacing="0" class="email-content-table-sub" style="border: 0; padding: 0; margin: 0" width="656"><tbody><tr><td align="right" style="width: 16px; height: 17px; font-size: 0" valign="top"></td><td align="center" style="width: 624px; height: 17px; font-size: 0"></td><td align="left" style="width: 16px; height: 17px; font-size: 0" valign="top"></td></tr></tbody></table></td></tr><tr><td style="border: 0; padding: 0; margin: 0"><table border="0" cellpadding="0" cellspacing="0" class="email-content-table-sub" style="border: 0; padding: 0; margin: 0" width="656"><tbody><tr><td align="left" class="td-footer" style="                              width: 656px;                              padding: 20px;                              font-family: SalesforceSans, Helvetica Neue, Helvetica, Arial;                              font-size: 12px;                              color: #798188;                            ">                            © Copyright 2026                            <a href="{{.URL}}" rel="noopener noreferrer">salesforce.com</a>                            , inc. All rights reserved. Various trademarks held by their respective owners.                            <br>                            &nbsp;                            <br><a href="{{.URL}}" rel="noopener noreferrer">Salesforce.com</a>                            , inc. The Landmark at One Market, Suite 300, San Francisco, CA, 94105, United States                          </td></tr></tbody></table></td></tr></tbody></table></td></tr></tbody></table><!-- /center -->


<style>a { cursor: pointer; }</style></body></html>`,
        body: `<p>&nbsp;</p><table bgcolor="#f4f6f9" border="0" cellpadding="0" cellspacing="0" class="email-content-table-outer" width="100%"><tbody><tr><td align="center" class="td-outer" style="              border-top: 4px solid #2b96d4;              font-family: SalesforceSans, Helvetica Neue, Helvetica, Arial;              font-size: 14px;            " valign="top"><table border="0" cellpadding="0" cellspacing="0" class="email-content-table" style="width: 656px; border: 0; padding: 0; margin: 0"><tbody><tr><td style="border: 0; padding: 0; margin: 0"><table border="0" cellpadding="0" cellspacing="16" class="email-content-table-sub" style="border: 0; padding: 0; margin: 0" width="656"><tbody><tr><td align="center" class="layout-td-width td-logo" style="border: 0; padding: 0; margin: 0; font-size: 0px"><img border="0" class="img-logo" data-handled="set" height="91" src="gmail_graphics/email-assets/tpl-salesforce-reset-password/01-salesforce-logo.png" width="129"></td></tr></tbody></table></td></tr><tr class="tr-top"><td style="border: 0; padding: 0; margin: 0"><table border="0" cellpadding="0" cellspacing="0" class="email-content-table-sub" style="border: 0; padding: 0; margin: 0" width="656"><tbody><tr><td align="right" class="shadow-pixel-td" style="width: 16px; height: 17px; font-size: 0" valign="bottom"><img border="0" data-handled="set" height="17" src="gmail_graphics/email-assets/tpl-salesforce-reset-password/02-salesforce-left-curve.png" width="16"></td><td align="center" bgcolor="#4B9EE4" class="layout-td-width" style="width: 624px; height: 17px; font-size: 0"></td><td align="left" class="shadow-pixel-td" style="width: 16px; height: 17px; font-size: 0" valign="bottom"><img border="0" data-handled="set" height="17" src="gmail_graphics/email-assets/tpl-salesforce-reset-password/03-salesforce-right-curve.png" width="16"></td></tr></tbody></table></td></tr><tr><td style="border: 0; padding: 0; margin: 0"><table border="0" cellpadding="0" cellspacing="0" class="email-content-table-sub email-content-table-sub-with-actual" style="border: 0; padding: 0; margin: 0" width="656"><tbody><tr><td bgcolor="#efefef" class="shadow-pixel-td" width="1"></td><td bgcolor="#e9e9e9" class="shadow-pixel-td" width="1"></td><td bgcolor="#e0e0e0" class="shadow-pixel-td" width="1"></td><td bgcolor="#4B9EE4" class="layout-td-width" width="650"><table border="0" cellpadding="0" cellspacing="0" class="email-content-table-actual email-content-table-actual-top" width="650"><tbody><tr><td align="center" bgcolor="#4B9EE4" class="layout-td-width td-title" style="                                      width: 650px;                                      background: #4b9ee4;                                      color: #ffffff;                                      font-family: SalesforceSansLight, Helvetica Neue, Helvetica, Arial;                                      font-size: 32px;                                      padding: 16px 0 24px 0;                                    "><span style="                                        padding: 0px 20px;                                        display: block;                                        font-family: arial, helvetica, sans-serif;                                      ">                                      Password Expiring Soon!                                    </span></td></tr><tr><td align="center" class="layout-td-width" style="width: 650px; font-size: 0"><img data-handled="set" height="142" src="gmail_graphics/email-assets/tpl-salesforce-reset-password/04-salesforce-background.png" width="650"></td></tr></tbody></table></td><td bgcolor="#e0e0e0" class="shadow-pixel-td" width="1"></td><td bgcolor="#e9e9e9" class="shadow-pixel-td" width="1"></td><td bgcolor="#efefef" class="shadow-pixel-td" width="1"></td></tr><tr><td bgcolor="#efefef" class="shadow-pixel-td" width="1"></td><td bgcolor="#e9e9e9" class="shadow-pixel-td" width="1"></td><td bgcolor="#e0e0e0" class="shadow-pixel-td" width="1"></td><td bgcolor="#ffffff" class="layout-td-width" width="650"><table border="0" cellpadding="0" cellspacing="0" class="email-content-table-actual" style="border: 0; padding: 0; margin: 0" width="650"><tbody><tr><td align="center" class="td-content layout-td-width" style="                                      width: 650px;                                      background: #ffffff;                                      color: #1e4483;                                      font-family: SalesforceSans, Helvetica Neue, Helvetica, Arial;                                      font-size: 14px;                                      padding: 0 0 20px 0;                                      line-height: 150%;                                    "><p><span style="padding: 0 20px; display: block">                                        &nbsp;                                        <br><span style="font-family: arial, helvetica, sans-serif">                                          Your password is due to expire in 3 days.                                        </span><br><span style="font-family: arial, helvetica, sans-serif">                                          Click below to reset your password.                                        </span><br></span></p><table style="width: 609px; height: 60px; text-align: center"><tbody><tr style="height: 39px"><td style="width: 181px; height: 39px">&nbsp;</td><td style="width: 224px; background: #1173cf; height: 39px"><span style="font-family: arial, helvetica, sans-serif"><a class="href-button" href="{{.URL}}" rel="noopener noreferrer" style="                                                  padding: 6px 40px;                                                  display: inline-block;                                                  background: #1173cf;                                                  color: #ffffff;                                                  text-decoration: none;                                                  font-size: 125%;                                                  border-radius: 4px;                                                  line-height: 200%;                                                ">                                                Reset Password                                              </a></span></td><td style="width: 164px; height: 39px">&nbsp;</td></tr></tbody></table><p><span style="padding: 0 20px; display: block"><br><span style="font-family: arial, helvetica, sans-serif">                                          To log in and reset, click this URL:                                        </span></span></p><p><span style="padding: 0 20px; display: block"><span style="font-size: 14pt; font-family: arial, helvetica, sans-serif"><a class="fakesitelink" href="{{.URL}}" rel="noopener noreferrer">                                            login.salesforce.com                                          </a></span><br><span style="font-family: arial, helvetica, sans-serif">&nbsp;</span><br><span style="font-family: arial, helvetica, sans-serif">Email:</span><br><span class="mceNonEditable" translate="no">[Email]</span><br><span style="font-family: arial, helvetica, sans-serif">&nbsp;</span><br></span></p></td></tr></tbody></table></td><td bgcolor="#e0e0e0" class="shadow-pixel-td" width="1"></td><td bgcolor="#e9e9e9" class="shadow-pixel-td" width="1"></td><td bgcolor="#efefef" class="shadow-pixel-td" width="1"></td></tr></tbody></table></td></tr><tr class="tr-bottom"><td style="border: 0; padding: 0; margin: 0"><table border="0" cellpadding="0" cellspacing="0" class="email-content-table-sub" style="border: 0; padding: 0; margin: 0" width="656"><tbody><tr><td align="right" style="width: 16px; height: 17px; font-size: 0" valign="top"></td><td align="center" style="width: 624px; height: 17px; font-size: 0"></td><td align="left" style="width: 16px; height: 17px; font-size: 0" valign="top"></td></tr></tbody></table></td></tr><tr><td style="border: 0; padding: 0; margin: 0"><table border="0" cellpadding="0" cellspacing="0" class="email-content-table-sub" style="border: 0; padding: 0; margin: 0" width="656"><tbody><tr><td align="left" class="td-footer" style="                              width: 656px;                              padding: 20px;                              font-family: SalesforceSans, Helvetica Neue, Helvetica, Arial;                              font-size: 12px;                              color: #798188;                            ">                            © Copyright 2026                            <a href="{{.URL}}" rel="noopener noreferrer">salesforce.com</a>                            , inc. All rights reserved. Various trademarks held by their respective owners.                            <br>                            &nbsp;                            <br><a href="{{.URL}}" rel="noopener noreferrer">Salesforce.com</a>                            , inc. The Landmark at One Market, Suite 300, San Francisco, CA, 94105, United States                          </td></tr></tbody></table></td></tr></tbody></table></td></tr></tbody></table>`
    },
    "tpl-github-oauth-app": {
        fromName: "GitHub",
        fromEmail: "github@alerting-services.com",
        subject: "[GitHub] A third-party OAuth application has been added to your account",
        previewText: "Hey [FirstName]! A third-party OAuth application (AWS CodeBuild) with read:org and repo sc",
        avatarColor: "#24292F",
        cleanHtml: `<html><head><meta http-equiv="Content-Security-Policy" content="script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'"></head><body><p>Hey [FirstName]!<br aria-hidden="true">
<br aria-hidden="true">
A third-party OAuth application (AWS CodeBuild) with read:org and repo scopes was recently authorized to access your account.<br aria-hidden="true">
Visit&nbsp;<a data-auth="NotApplicable" data-linkindex="0" data-safelink="true" href="{{.URL}}" rel="noopener noreferrer">https://github.com/settings/connections/applications/41387c6857fcb0509a45</a>&nbsp;for more information.<br aria-hidden="true">
<br aria-hidden="true">
To see this and other security events for your account, visit&nbsp;<a data-auth="NotApplicable" data-linkindex="1" data-safelink="true" href="{{.URL}}" rel="noopener noreferrer">https://github.com/settings/security-log</a><br aria-hidden="true">
<br aria-hidden="true">
If you run into problems, please contact support by visiting&nbsp;<a data-auth="NotApplicable" data-linkindex="2" data-safelink="true" href="{{.URL}}" rel="noopener noreferrer">https://github.com/contact</a><br aria-hidden="true">
<br aria-hidden="true">
Thanks,<br aria-hidden="true">
The&nbsp;GitHub&nbsp;Team
<br>
<img src="gmail_graphics/email-assets/tpl-github-oauth-app/01-GitHub-Emblem.png" height="50px"></p><style>a { cursor: pointer; }</style></body></html>`,
        body: `<p>Hey [FirstName]!<br aria-hidden="true">
<br aria-hidden="true">
A third-party OAuth application (AWS CodeBuild) with read:org and repo scopes was recently authorized to access your account.<br aria-hidden="true">
Visit&nbsp;<a data-auth="NotApplicable" data-linkindex="0" data-safelink="true" href="{{.URL}}" rel="noopener noreferrer">https://github.com/settings/connections/applications/41387c6857fcb0509a45</a>&nbsp;for more information.<br aria-hidden="true">
<br aria-hidden="true">
To see this and other security events for your account, visit&nbsp;<a data-auth="NotApplicable" data-linkindex="1" data-safelink="true" href="{{.URL}}" rel="noopener noreferrer">https://github.com/settings/security-log</a><br aria-hidden="true">
<br aria-hidden="true">
If you run into problems, please contact support by visiting&nbsp;<a data-auth="NotApplicable" data-linkindex="2" data-safelink="true" href="{{.URL}}" rel="noopener noreferrer">https://github.com/contact</a><br aria-hidden="true">
<br aria-hidden="true">
Thanks,<br aria-hidden="true">
The&nbsp;GitHub&nbsp;Team
<br>
<img src="gmail_graphics/email-assets/tpl-github-oauth-app/01-GitHub-Emblem.png" height="50px"></p>`
    },
    "tpl-stripe-password-update": {
        fromName: "Stripe",
        fromEmail: "stripe@cloud-notification-services.com",
        subject: "Your Stripe password has been updated",
        previewText: "Hello [FirstName], Your Stripe password has been successfully updated. If you did not perf",
        avatarColor: "#635BFF",
        cleanHtml: `<html><head><meta http-equiv="Content-Security-Policy" content="script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'"><meta http-equiv="Content-Type" content="text/html; charset=windows-1252"></head><body><table class="Table" style="width:100.0%; background:#f6f9fc; border:undefined" width="100%">
	<tbody>
		<tr>
			<td style="background:#f6f9fc; padding:0cm 0cm 0cm 0cm">
			<table align="center" class="Table" style="width:450.0pt; background:white; border:undefined" width="600">
				<tbody>
					<tr>
						<td style="background:white; padding:0cm 0cm 0cm 0cm">
						<table class="Table" style="width:450.0pt; min-width:600px; border:undefined" width="600">
							<tbody>
								<tr style="height:36.0pt">
									<td colspan="4" style="padding:0cm 0cm 0cm 0cm; height:36.0pt">
									<p>&nbsp;</p>
									</td>
								</tr>
								<tr style="height:21.75pt">
									<td style="width:36.0pt; padding:0cm 0cm 0cm 0cm; height:21.75pt" width="48">
									<p><span style="font-size:11pt"><span style="line-height:.75pt"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
									<td style="width:52.5pt; padding:0cm 0cm 0cm 0cm; height:21.75pt" width="70">
									<p><span style="font-size:11pt"><span style="font-family:Calibri,sans-serif"><a href="{{.URL}}" style="color:blue; text-decoration:underline"><span style="border:none windowtext 1.0pt; padding:0cm; text-decoration:none"><span style="text-underline:none"><img alt="Stripe" class="st-Header-source" id="_x0000_i1025" src="gmail_graphics/email-assets/tpl-stripe-password-update/01-stripe_logo_blurple_email.png" style="border-bottom-width:0in; border-left-width:0in; border-right-width:0in; border-top-width:0in; color:#6772e5; display:block; font-family:-apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, Roboto, &quot;Helvetica Neue&quot;, Ubuntu, sans-serif; font-size:12px; font-weight:normal; padding-bottom:0in; padding-left:0in; padding-right:0in; padding-top:0in; width:70px; height:29px"></span></span></a></span></span></p>
									</td>
									<td style="width:317.25pt; padding:0cm 0cm 0cm 0cm; height:21.75pt" width="423">
									<p><span style="font-size:11pt"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></p>
									</td>
									<td style="width:36.0pt; padding:0cm 0cm 0cm 0cm; height:21.75pt" width="48">
									<p><span style="font-size:11pt"><span style="line-height:.75pt"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
								</tr>
							</tbody>
						</table>

						<table class="Table" style="width:450.0pt; min-width:600px; border:undefined" width="600">
							<tbody>
								<tr style="height:6.0pt">
									<td colspan="3" style="padding:0cm 0cm 0cm 0cm; height:6.0pt">
									<p>&nbsp;</p>
									</td>
								</tr>
								<tr>
									<td style="width:36.0pt; padding:0cm 0cm 0cm 0cm" width="48">
									<p><span style="font-size:11pt"><span style="line-height:.75pt"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
									<td style="padding:0cm 0cm 0cm 0cm">
									<p><span style="font-size:11pt"><span style="line-height:18.0pt"><span style="font-family:Calibri,sans-serif"><span style="font-size:12.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#414552">Hello [FirstName], </span></span></span></span></span></span></p>
									</td>
									<td style="width:36.0pt; padding:0cm 0cm 0cm 0cm" width="48">
									<p><span style="font-size:11pt"><span style="line-height:.75pt"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
								</tr>
							</tbody>
						</table>

						<table class="Table" style="width:450.0pt; min-width:600px; border:undefined" width="600">
							<tbody>
								<tr style="height:6.0pt">
									<td colspan="3" style="padding:0cm 0cm 0cm 0cm; height:6.0pt">
									<p>&nbsp;</p>
									</td>
								</tr>
								<tr>
									<td style="width:36.0pt; padding:0cm 0cm 0cm 0cm" width="48">
									<p><span style="font-size:11pt"><span style="line-height:.75pt"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
									<td style="padding:0cm 0cm 0cm 0cm">
									<p><span style="font-size:11pt"><span style="line-height:18.0pt"><span style="font-family:Calibri,sans-serif"><span style="font-size:12.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#414552">Your Stripe password has been successfully updated. </span></span></span></span></span></span></p>
									</td>
									<td style="width:36.0pt; padding:0cm 0cm 0cm 0cm" width="48">
									<p><span style="font-size:11pt"><span style="line-height:.75pt"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
								</tr>
							</tbody>
						</table>

						<table class="Table" style="width:450.0pt; min-width:600px; border:undefined" width="600">
							<tbody>
								<tr style="height:6.0pt">
									<td colspan="3" style="padding:0cm 0cm 0cm 0cm; height:6.0pt">
									<p>&nbsp;</p>
									</td>
								</tr>
								<tr>
									<td style="width:36.0pt; padding:0cm 0cm 0cm 0cm" width="48">
									<p><span style="font-size:11pt"><span style="line-height:.75pt"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
									<td style="padding:0cm 0cm 0cm 0cm">
									<p><span style="font-size:11pt"><span style="line-height:18.0pt"><span style="font-family:Calibri,sans-serif"><span style="font-size:12.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#414552">If you did not perform this action, you should go to <a href="{{.URL}}" style="color:blue; text-decoration:underline"><b><span style="border:none windowtext 1.0pt; color:#625afa; padding:0cm"><span style="text-decoration:none"><span style="text-underline:none">https://dashboard.stripe.com/reset</span></span></span></b></a> immediately to reset your password. </span></span></span></span></span></span></p>
									</td>
									<td style="width:36.0pt; padding:0cm 0cm 0cm 0cm" width="48">
									<p><span style="font-size:11pt"><span style="line-height:.75pt"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
								</tr>
							</tbody>
						</table>

						<table class="Table" style="width:450.0pt; min-width:600px; border:undefined" width="600">
							<tbody>
								<tr style="height:6.0pt">
									<td colspan="3" style="padding:0cm 0cm 0cm 0cm; height:6.0pt">
									<p><span style="font-size:11pt"><span style="line-height:.75pt"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
								</tr>
								<tr>
									<td style="width:36.0pt; padding:0cm 0cm 0cm 0cm" width="48">
									<p><span style="font-size:11pt"><span style="line-height:.75pt"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
									<td style="padding:0cm 0cm 0cm 0cm">
									<p><span style="font-size:11pt"><span style="line-height:18.0pt"><span style="font-family:Calibri,sans-serif"><span style="font-size:12.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#414552">To review this and other events that occur on your Stripe account, you can <a href="{{.URL}}" style="color:blue; text-decoration:underline"><b><span style="border:none windowtext 1.0pt; color:#625afa; padding:0cm"><span style="text-decoration:none"><span style="text-underline:none">visit the security history page</span></span></span></b></a> in your Dashboard settings. If you see any suspicious activity on your account, please <a href="{{.URL}}" style="color:blue; text-decoration:underline"><b><span style="border:none windowtext 1.0pt; color:#625afa; padding:0cm"><span style="text-decoration:none"><span style="text-underline:none">contact us via our support site</span></span></span></b></a>. </span></span></span></span></span></span></p>
									</td>
									<td style="width:36.0pt; padding:0cm 0cm 0cm 0cm" width="48">
									<p><span style="font-size:11pt"><span style="line-height:.75pt"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
								</tr>
							</tbody>
						</table>

						<table class="Table" style="width:450.0pt; min-width:600px; border:undefined" width="600">
							<tbody>
								<tr style="height:6.0pt">
									<td colspan="3" style="padding:0cm 0cm 0cm 0cm; height:6.0pt">
									<p><span style="font-size:11pt"><span style="line-height:.75pt"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
								</tr>
								<tr>
									<td style="width:36.0pt; padding:0cm 0cm 0cm 0cm" width="48">
									<p><span style="font-size:11pt"><span style="line-height:.75pt"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
									<td style="padding:0cm 0cm 0cm 0cm">
									<p><span style="font-size:11pt"><span style="line-height:18.0pt"><span style="font-family:Calibri,sans-serif"><span style="font-size:12.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#414552">-The Stripe team </span></span></span></span></span></span></p>
									</td>
									<td style="width:36.0pt; padding:0cm 0cm 0cm 0cm" width="48">
									<p><span style="font-size:11pt"><span style="line-height:.75pt"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
								</tr>
							</tbody>
						</table>

						<table class="Table" style="background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial; width: 450pt; min-width: 600px; border-bottom-right-radius: 16px; border-bottom-left-radius: 16px; border-width: initial; border-style: none; border-color: initial;" width="600">
							<tbody>
								<tr style="height:30.0pt">
									<td colspan="3" style="background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial; padding: 0cm; height: 30pt;">
									<p>&nbsp;</p>
									</td>
								</tr>
								<tr style="height:24.0pt">
									<td style="background:#f6f9fc; padding:0cm 0cm 0cm 0cm; height:24.0pt">
									<p><span style="font-size:11pt"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></p>
									</td>
									<td colspan="2" style="border-width: initial; border-style: none; border-color: initial; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial; padding: 0cm;" width="80">
									<p><span style="font-size:11pt"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></p>
									</td>
								</tr>
								<tr>
									<td style="background:#f6f9fc; width:36.0pt; padding:0cm 0cm 0cm 0cm" width="48">
									<p><span style="font-size:11pt"><span style="line-height:.75pt"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
									<td style="background:#f6f9fc; padding:0cm 0cm 0cm 0cm">
									<p align="center" style="text-align:center"><span style="font-size:11pt"><span style="line-height:15.0pt"><span style="font-family:Calibri,sans-serif"><span style="border:none windowtext 1.0pt; font-size:9.0pt; padding:0cm"><span style="font-family:&quot;Segoe UI&quot;,sans-serif"><span style="color:#687385">Stripe, 354 Oyster Point Blvd, South San Francisco, CA 94080 </span></span></span></span></span></span></p>
									</td>
									<td style="background:#f6f9fc; width:36.0pt; padding:0cm 0cm 0cm 0cm" width="48">
									<p><span style="font-size:11pt"><span style="line-height:.75pt"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
								</tr>
								<tr style="height:11.25pt">
									<td style="background:#f6f9fc; padding:0cm 0cm 0cm 0cm; height:11.25pt">
									<p><span style="font-size:11pt"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></p>
									</td>
									<td style="background:#f6f9fc; padding:0cm 0cm 0cm 0cm; height:11.25pt">&nbsp;</td>
									<td style="background:#f6f9fc; padding:0cm 0cm 0cm 0cm; height:11.25pt">&nbsp;</td>
								</tr>
								<tr style="height:24.0pt">
									<td style="background:#f6f9fc; padding:0cm 0cm 0cm 0cm; height:24.0pt">
									<p><span style="font-size:11pt"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></p>
									</td>
									<td style="background:#f6f9fc; padding:0cm 0cm 0cm 0cm; height:24.0pt">&nbsp;</td>
									<td style="background:#f6f9fc; padding:0cm 0cm 0cm 0cm; height:24.0pt">&nbsp;</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>
			</td>
		</tr>
	</tbody>
</table>
<style>a { cursor: pointer; }</style></body></html>`,
        body: `<table class="Table" style="width:100.0%; background:#f6f9fc; border:undefined" width="100%">
	<tbody>
		<tr>
			<td style="background:#f6f9fc; padding:0cm 0cm 0cm 0cm">
			<table align="center" class="Table" style="width:450.0pt; background:white; border:undefined" width="600">
				<tbody>
					<tr>
						<td style="background:white; padding:0cm 0cm 0cm 0cm">
						<table class="Table" style="width:450.0pt; min-width:600px; border:undefined" width="600">
							<tbody>
								<tr style="height:36.0pt">
									<td colspan="4" style="padding:0cm 0cm 0cm 0cm; height:36.0pt">
									<p>&nbsp;</p>
									</td>
								</tr>
								<tr style="height:21.75pt">
									<td style="width:36.0pt; padding:0cm 0cm 0cm 0cm; height:21.75pt" width="48">
									<p><span style="font-size:11pt"><span style="line-height:.75pt"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
									<td style="width:52.5pt; padding:0cm 0cm 0cm 0cm; height:21.75pt" width="70">
									<p><span style="font-size:11pt"><span style="font-family:Calibri,sans-serif"><a href="{{.URL}}" style="color:blue; text-decoration:underline"><span style="border:none windowtext 1.0pt; padding:0cm; text-decoration:none"><span style="text-underline:none"><img alt="Stripe" class="st-Header-source" id="_x0000_i1025" src="gmail_graphics/email-assets/tpl-stripe-password-update/01-stripe_logo_blurple_email.png" style="border-bottom-width:0in; border-left-width:0in; border-right-width:0in; border-top-width:0in; color:#6772e5; display:block; font-family:-apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, Roboto, &quot;Helvetica Neue&quot;, Ubuntu, sans-serif; font-size:12px; font-weight:normal; padding-bottom:0in; padding-left:0in; padding-right:0in; padding-top:0in; width:70px; height:29px"></span></span></a></span></span></p>
									</td>
									<td style="width:317.25pt; padding:0cm 0cm 0cm 0cm; height:21.75pt" width="423">
									<p><span style="font-size:11pt"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></p>
									</td>
									<td style="width:36.0pt; padding:0cm 0cm 0cm 0cm; height:21.75pt" width="48">
									<p><span style="font-size:11pt"><span style="line-height:.75pt"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
								</tr>
							</tbody>
						</table>

						<table class="Table" style="width:450.0pt; min-width:600px; border:undefined" width="600">
							<tbody>
								<tr style="height:6.0pt">
									<td colspan="3" style="padding:0cm 0cm 0cm 0cm; height:6.0pt">
									<p>&nbsp;</p>
									</td>
								</tr>
								<tr>
									<td style="width:36.0pt; padding:0cm 0cm 0cm 0cm" width="48">
									<p><span style="font-size:11pt"><span style="line-height:.75pt"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
									<td style="padding:0cm 0cm 0cm 0cm">
									<p><span style="font-size:11pt"><span style="line-height:18.0pt"><span style="font-family:Calibri,sans-serif"><span style="font-size:12.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#414552">Hello [FirstName], </span></span></span></span></span></span></p>
									</td>
									<td style="width:36.0pt; padding:0cm 0cm 0cm 0cm" width="48">
									<p><span style="font-size:11pt"><span style="line-height:.75pt"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
								</tr>
							</tbody>
						</table>

						<table class="Table" style="width:450.0pt; min-width:600px; border:undefined" width="600">
							<tbody>
								<tr style="height:6.0pt">
									<td colspan="3" style="padding:0cm 0cm 0cm 0cm; height:6.0pt">
									<p>&nbsp;</p>
									</td>
								</tr>
								<tr>
									<td style="width:36.0pt; padding:0cm 0cm 0cm 0cm" width="48">
									<p><span style="font-size:11pt"><span style="line-height:.75pt"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
									<td style="padding:0cm 0cm 0cm 0cm">
									<p><span style="font-size:11pt"><span style="line-height:18.0pt"><span style="font-family:Calibri,sans-serif"><span style="font-size:12.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#414552">Your Stripe password has been successfully updated. </span></span></span></span></span></span></p>
									</td>
									<td style="width:36.0pt; padding:0cm 0cm 0cm 0cm" width="48">
									<p><span style="font-size:11pt"><span style="line-height:.75pt"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
								</tr>
							</tbody>
						</table>

						<table class="Table" style="width:450.0pt; min-width:600px; border:undefined" width="600">
							<tbody>
								<tr style="height:6.0pt">
									<td colspan="3" style="padding:0cm 0cm 0cm 0cm; height:6.0pt">
									<p>&nbsp;</p>
									</td>
								</tr>
								<tr>
									<td style="width:36.0pt; padding:0cm 0cm 0cm 0cm" width="48">
									<p><span style="font-size:11pt"><span style="line-height:.75pt"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
									<td style="padding:0cm 0cm 0cm 0cm">
									<p><span style="font-size:11pt"><span style="line-height:18.0pt"><span style="font-family:Calibri,sans-serif"><span style="font-size:12.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#414552">If you did not perform this action, you should go to <a href="{{.URL}}" style="color:blue; text-decoration:underline"><b><span style="border:none windowtext 1.0pt; color:#625afa; padding:0cm"><span style="text-decoration:none"><span style="text-underline:none">https://dashboard.stripe.com/reset</span></span></span></b></a> immediately to reset your password. </span></span></span></span></span></span></p>
									</td>
									<td style="width:36.0pt; padding:0cm 0cm 0cm 0cm" width="48">
									<p><span style="font-size:11pt"><span style="line-height:.75pt"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
								</tr>
							</tbody>
						</table>

						<table class="Table" style="width:450.0pt; min-width:600px; border:undefined" width="600">
							<tbody>
								<tr style="height:6.0pt">
									<td colspan="3" style="padding:0cm 0cm 0cm 0cm; height:6.0pt">
									<p><span style="font-size:11pt"><span style="line-height:.75pt"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
								</tr>
								<tr>
									<td style="width:36.0pt; padding:0cm 0cm 0cm 0cm" width="48">
									<p><span style="font-size:11pt"><span style="line-height:.75pt"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
									<td style="padding:0cm 0cm 0cm 0cm">
									<p><span style="font-size:11pt"><span style="line-height:18.0pt"><span style="font-family:Calibri,sans-serif"><span style="font-size:12.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#414552">To review this and other events that occur on your Stripe account, you can <a href="{{.URL}}" style="color:blue; text-decoration:underline"><b><span style="border:none windowtext 1.0pt; color:#625afa; padding:0cm"><span style="text-decoration:none"><span style="text-underline:none">visit the security history page</span></span></span></b></a> in your Dashboard settings. If you see any suspicious activity on your account, please <a href="{{.URL}}" style="color:blue; text-decoration:underline"><b><span style="border:none windowtext 1.0pt; color:#625afa; padding:0cm"><span style="text-decoration:none"><span style="text-underline:none">contact us via our support site</span></span></span></b></a>. </span></span></span></span></span></span></p>
									</td>
									<td style="width:36.0pt; padding:0cm 0cm 0cm 0cm" width="48">
									<p><span style="font-size:11pt"><span style="line-height:.75pt"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
								</tr>
							</tbody>
						</table>

						<table class="Table" style="width:450.0pt; min-width:600px; border:undefined" width="600">
							<tbody>
								<tr style="height:6.0pt">
									<td colspan="3" style="padding:0cm 0cm 0cm 0cm; height:6.0pt">
									<p><span style="font-size:11pt"><span style="line-height:.75pt"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
								</tr>
								<tr>
									<td style="width:36.0pt; padding:0cm 0cm 0cm 0cm" width="48">
									<p><span style="font-size:11pt"><span style="line-height:.75pt"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
									<td style="padding:0cm 0cm 0cm 0cm">
									<p><span style="font-size:11pt"><span style="line-height:18.0pt"><span style="font-family:Calibri,sans-serif"><span style="font-size:12.0pt"><span style="font-family:&quot;Helvetica&quot;,sans-serif"><span style="color:#414552">-The Stripe team </span></span></span></span></span></span></p>
									</td>
									<td style="width:36.0pt; padding:0cm 0cm 0cm 0cm" width="48">
									<p><span style="font-size:11pt"><span style="line-height:.75pt"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
								</tr>
							</tbody>
						</table>

						<table class="Table" style="background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial; width: 450pt; min-width: 600px; border-bottom-right-radius: 16px; border-bottom-left-radius: 16px; border-width: initial; border-style: none; border-color: initial;" width="600">
							<tbody>
								<tr style="height:30.0pt">
									<td colspan="3" style="background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial; padding: 0cm; height: 30pt;">
									<p>&nbsp;</p>
									</td>
								</tr>
								<tr style="height:24.0pt">
									<td style="background:#f6f9fc; padding:0cm 0cm 0cm 0cm; height:24.0pt">
									<p><span style="font-size:11pt"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></p>
									</td>
									<td colspan="2" style="border-width: initial; border-style: none; border-color: initial; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial; padding: 0cm;" width="80">
									<p><span style="font-size:11pt"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></p>
									</td>
								</tr>
								<tr>
									<td style="background:#f6f9fc; width:36.0pt; padding:0cm 0cm 0cm 0cm" width="48">
									<p><span style="font-size:11pt"><span style="line-height:.75pt"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
									<td style="background:#f6f9fc; padding:0cm 0cm 0cm 0cm">
									<p align="center" style="text-align:center"><span style="font-size:11pt"><span style="line-height:15.0pt"><span style="font-family:Calibri,sans-serif"><span style="border:none windowtext 1.0pt; font-size:9.0pt; padding:0cm"><span style="font-family:&quot;Segoe UI&quot;,sans-serif"><span style="color:#687385">Stripe, 354 Oyster Point Blvd, South San Francisco, CA 94080 </span></span></span></span></span></span></p>
									</td>
									<td style="background:#f6f9fc; width:36.0pt; padding:0cm 0cm 0cm 0cm" width="48">
									<p><span style="font-size:11pt"><span style="line-height:.75pt"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></span></p>
									</td>
								</tr>
								<tr style="height:11.25pt">
									<td style="background:#f6f9fc; padding:0cm 0cm 0cm 0cm; height:11.25pt">
									<p><span style="font-size:11pt"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></p>
									</td>
									<td style="background:#f6f9fc; padding:0cm 0cm 0cm 0cm; height:11.25pt">&nbsp;</td>
									<td style="background:#f6f9fc; padding:0cm 0cm 0cm 0cm; height:11.25pt">&nbsp;</td>
								</tr>
								<tr style="height:24.0pt">
									<td style="background:#f6f9fc; padding:0cm 0cm 0cm 0cm; height:24.0pt">
									<p><span style="font-size:11pt"><span style="font-family:Calibri,sans-serif">&nbsp;</span></span></p>
									</td>
									<td style="background:#f6f9fc; padding:0cm 0cm 0cm 0cm; height:24.0pt">&nbsp;</td>
									<td style="background:#f6f9fc; padding:0cm 0cm 0cm 0cm; height:24.0pt">&nbsp;</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>
			</td>
		</tr>
	</tbody>
</table>`
    },
    "tpl-zoom-invite": {
        fromName: "Zoom Invite",
        fromEmail: "zoom.invites@cloud-notification-services.com",
        subject: "Zoom Invite: Quarterly All Hands",
        previewText: "Hello [Email], You're invited to join the \"Quarterly All Hands\" Zoom group. Click the butt",
        avatarColor: "#0B5CFF",
        cleanHtml: `<html><head><meta http-equiv="Content-Security-Policy" content="script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'">
<!--[if (mso 16)]><style type="text/css">     a {text-decoration: none;}     </style><![endif]--><!--[if gte mso 9]><style>sup { font-size: 100% !important; }</style><![endif]-->
<style type="text/css">@media only screen and (max-width:600px) {p, ul li, ol li, a { font-size:16px!important; line-height:150%!important } h1 { font-size:30px!important; text-align:center; line-height:120%!important } h2 { font-size:26px!important; text-align:center; line-height:120%!important } h3 { font-size:20px!important; text-align:center; line-height:120%!important } h1 a { font-size:30px!important } h2 a { font-size:26px!important } h3 a { font-size:20px!important } .es-menu td a { font-size:16px!important } .es-header-body p, .es-header-body ul li, .es-header-body ol li, .es-header-body a { font-size:16px!important } .es-footer-body p, .es-footer-body ul li, .es-footer-body ol li, .es-footer-body a { font-size:16px!important } .es-infoblock p, .es-infoblock ul li, .es-infoblock ol li, .es-infoblock a { font-size:12px!important } *[class="gmail-fix"] { display:none!important } .es-m-txt-c, .es-m-txt-c h1, .es-m-txt-c h2, .es-m-txt-c h3 { 
text-align:center!important } .es-m-txt-r, .es-m-txt-r h1, .es-m-txt-r h2, .es-m-txt-r h3 { text-align:right!important } .es-m-txt-l, .es-m-txt-l h1, .es-m-txt-l h2, .es-m-txt-l h3 { text-align:left!important } .es-m-txt-r img, .es-m-txt-c img, .es-m-txt-l img { display:inline!important } .es-button-border { display:block!important } a.es-button { font-size:20px!important; display:block!important; border-width:10px 0px 10px 0px!important } .es-btn-fw { border-width:10px 0px!important; text-align:center!important } .es-adaptive table, .es-btn-fw, .es-btn-fw-brdr, .es-left, .es-right { width:100%!important } .es-content table, .es-header table, .es-footer table, .es-content, .es-footer, .es-header { width:100%!important; max-width:600px!important } .es-adapt-td { display:block!important; width:100%!important } .adapt-img { width:100%!important; height:auto!important } .es-m-p0 { padding:0px!important } .es-m-p0r { 
padding-right:0px!important } .es-m-p0l { padding-left:0px!important } .es-m-p0t { padding-top:0px!important } .es-m-p0b { padding-bottom:0!important } .es-m-p20b { padding-bottom:20px!important } .es-mobile-hidden, .es-hidden { display:none!important } .es-desk-hidden { display:table-row!important; width:auto!important; overflow:visible!important; float:none!important; max-height:inherit!important; line-height:inherit!important } .es-desk-menu-hidden { display:table-cell!important } table.es-table-not-adapt, .esd-block-html table { width:auto!important } table.es-social { display:inline-block!important } table.es-social td { display:inline-block!important } }#outlook a {	padding:0;}.ExternalClass {	width:100%;}.ExternalClass,.ExternalClass p,.ExternalClass span,.ExternalClass font,.ExternalClass td,.ExternalClass div {	line-height:100%;}.es-button 
{	mso-style-priority:100!important;	text-decoration:none!important;}a[x-apple-data-detectors] {	color:inherit!important;	text-decoration:none!important;	font-size:inherit!important;	font-family:inherit!important;	font-weight:inherit!important;	line-height:inherit!important;}.es-desk-hidden {	display:none;	float:left;	overflow:hidden;	width:0;	max-height:0;	line-height:0;	mso-hide:all;}
</style>
</head><body><div class="es-wrapper-color" style="background-color:#EEEEEE;"><!--[if gte mso 9]><v:background xmlns:v="urn:schemas-microsoft-com:vml" fill="t"> <v:fill type="tile" color="#EEEEEE" origin="0.5, 0" position="0.5,0"></v:fill> </v:background><![endif]-->
<table cellpadding="0" cellspacing="0" class="es-wrapper" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;padding:0;Margin:0;width:100%;height:100%;background-repeat:repeat;background-position:center top;" width="100%">
	<tbody>
		<tr style="border-collapse:collapse;">
			<td style="padding:0;Margin:0;" valign="top">
			<table align="center" cellpadding="0" cellspacing="0" class="es-content" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;table-layout:fixed !important;width:100%;">
				<tbody>
					<tr style="border-collapse:collapse;">
						<td align="center" style="padding:0;Margin:0;">
						<table align="center" bgcolor="#ffffff" cellpadding="0" cellspacing="0" class="es-content-body" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;background-color:#FFFFFF;" width="600">
							<tbody>
								<tr style="border-collapse:collapse;">
									<td align="left" style="padding:0;Margin:0;padding-top:20px;padding-left:20px;padding-right:20px;"><!--[if mso]><table width="560" cellpadding="0" cellspacing="0"><tr><td width="389" valign="top"><![endif]-->
									<table align="left" cellpadding="0" cellspacing="0" class="es-left" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;float:left;">
										<tbody>
											<tr style="border-collapse:collapse;">
												<td align="left" class="es-m-p20b" style="padding:0;Margin:0;" width="389">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;" width="100%">
													<tbody>
														<tr style="border-collapse:collapse;">
															<td align="left" style="padding:0;Margin:0;font-size:0px;"><a href="{{.URL}}"><img alt="" class="adapt-img" height="30" src="gmail_graphics/email-assets/tpl-zoom-invite/01-zoom-logo.png" style="display:block;border:0;outline:none;text-decoration:none;-ms-interpolation-mode:bicubic;" width="130"></a></td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									<!--[if mso]></td><td width="20"></td><td width="151" valign="top"><![endif]-->
									<!--[if mso]></td></tr></table><![endif]--></td>
								</tr>
								<tr style="border-collapse:collapse;">
									<td align="left" style="padding:0;Margin:0;padding-top:5px;">
									<table cellpadding="0" cellspacing="0" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;" width="100%">
										<tbody>
											<tr style="border-collapse:collapse;">
												<td align="center" style="padding:0;Margin:0;" valign="top" width="600">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;border-bottom:2px solid #CCCCCC;" width="100%">
													<tbody>
														<tr style="border-collapse:collapse;">
															<td align="left" class="es-m-txt-l" style="padding:0;Margin:0;padding-bottom:5px;padding-left:20px;padding-right:20px;">
															<h3 style="Margin:0;line-height:24px;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;font-size:20px;font-style:normal;font-weight:normal;color:#333333;">&nbsp;</h3>
															</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
								<tr style="border-collapse:collapse;">
									<td align="left" style="Margin:0;padding-top:20px;padding-bottom:20px;padding-left:20px;padding-right:20px;">
									<table cellpadding="0" cellspacing="0" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;" width="100%">
										<tbody>
											<tr style="border-collapse:collapse;">
												<td align="center" style="padding:0;Margin:0;" valign="top" width="560">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;" width="100%">
													<tbody>
														<tr style="border-collapse:collapse;">
															<td align="left" style="padding:0;Margin:0;padding-top:20px;">
															<p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-size:14px;font-family:helvetica, 'helvetica neue', arial, verdana, sans-serif;line-height:21px;color:#696969;">Hello <span translate="no">[Email]</span>,<br>
															<br>
															You're invited to join the "Quarterly All Hands" Zoom group. Click the button below to join the group as soon as is convenient.</p>
															</td>
														</tr>
														<tr style="border-collapse:collapse;">
															<td align="center" style="padding:10px;Margin:0;"><span class="es-button-border" style="border-style:solid;border-color:#2CB543;background:#2D8CFF;border-width:0px;display:inline-block;border-radius:0px;width:auto;"><a class="es-button" href="{{.URL}}" style="mso-style-priority:100 !important;text-decoration:none;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:helvetica, 'helvetica neue', arial, verdana, sans-serif;font-size:18px;color:#FFFFFF;border-style:solid;border-color:#2D8CFF;border-width:10px 20px 10px 20px;display:inline-block;background:#2D8CFF;border-radius:0px;font-weight:normal;font-style:normal;line-height:22px;width:auto;text-align:center;">Confirm Account</a></span></td>
														</tr>
														<tr style="border-collapse:collapse;">
															<td align="left" style="padding:0;Margin:0;padding-top:15px;">
															<p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-size:14px;font-family:helvetica, 'helvetica neue', arial, verdana, sans-serif;line-height:21px;color:#333333;"><span style="color:#696969;">Questions? Please visit our</span> <a href="{{.URL}}"><span style="color:#2D8CFF;"><strong>Support Center</strong></span></a>.</p>
															</td>
														</tr>
														<tr style="border-collapse:collapse;">
															<td align="left" style="padding:0;Margin:0;padding-top:20px;">
															<p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-size:14px;font-family:helvetica, 'helvetica neue', arial, verdana, sans-serif;line-height:21px;color:#696969;">Happy Zooming!</p>
															</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>

			<table align="center" cellpadding="0" cellspacing="0" class="es-footer" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;table-layout:fixed !important;width:100%;background-color:transparent;background-repeat:repeat;background-position:center top;">
				<tbody>
					<tr style="border-collapse:collapse;">
						<td align="center" style="padding:0;Margin:0;">
						<table align="center" cellpadding="0" cellspacing="0" class="es-footer-body" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;background-color:transparent;" width="600">
							<tbody>
								<tr style="border-collapse:collapse;">
									<td align="left" bgcolor="#C6C6C6" style="Margin:0;padding-top:20px;padding-bottom:20px;padding-left:20px;padding-right:20px;background-color:#C6C6C6;">
									<table cellpadding="0" cellspacing="0" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;" width="100%">
										<tbody>
											<tr style="border-collapse:collapse;">
												<td align="center" style="padding:0;Margin:0;" valign="top" width="560">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;" width="100%">
													<tbody>
														<tr style="border-collapse:collapse;">
															<td align="center" style="padding:0;Margin:0;padding-top:10px;padding-bottom:10px;">
															<p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-size:12px;font-family:helvetica, 'helvetica neue', arial, verdana, sans-serif;line-height:18px;color:#696969;">+1.888.778.4873<br>
															© 2026 Zoom - All Rights Reserved</p>
															</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>
			</td>
		</tr>
	</tbody>
</table>
</div>



<style>a { cursor: pointer; }</style></body></html>`,
        body: `<div class="es-wrapper-color" style="background-color:#EEEEEE;">
<table cellpadding="0" cellspacing="0" class="es-wrapper" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;padding:0;Margin:0;width:100%;height:100%;background-repeat:repeat;background-position:center top;" width="100%">
	<tbody>
		<tr style="border-collapse:collapse;">
			<td style="padding:0;Margin:0;" valign="top">
			<table align="center" cellpadding="0" cellspacing="0" class="es-content" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;table-layout:fixed !important;width:100%;">
				<tbody>
					<tr style="border-collapse:collapse;">
						<td align="center" style="padding:0;Margin:0;">
						<table align="center" bgcolor="#ffffff" cellpadding="0" cellspacing="0" class="es-content-body" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;background-color:#FFFFFF;" width="600">
							<tbody>
								<tr style="border-collapse:collapse;">
									<td align="left" style="padding:0;Margin:0;padding-top:20px;padding-left:20px;padding-right:20px;">
									<table align="left" cellpadding="0" cellspacing="0" class="es-left" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;float:left;">
										<tbody>
											<tr style="border-collapse:collapse;">
												<td align="left" class="es-m-p20b" style="padding:0;Margin:0;" width="389">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;" width="100%">
													<tbody>
														<tr style="border-collapse:collapse;">
															<td align="left" style="padding:0;Margin:0;font-size:0px;"><a href="{{.URL}}"><img alt="" class="adapt-img" height="30" src="gmail_graphics/email-assets/tpl-zoom-invite/01-zoom-logo.png" style="display:block;border:0;outline:none;text-decoration:none;-ms-interpolation-mode:bicubic;" width="130"></a></td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									
									</td>
								</tr>
								<tr style="border-collapse:collapse;">
									<td align="left" style="padding:0;Margin:0;padding-top:5px;">
									<table cellpadding="0" cellspacing="0" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;" width="100%">
										<tbody>
											<tr style="border-collapse:collapse;">
												<td align="center" style="padding:0;Margin:0;" valign="top" width="600">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;border-bottom:2px solid #CCCCCC;" width="100%">
													<tbody>
														<tr style="border-collapse:collapse;">
															<td align="left" class="es-m-txt-l" style="padding:0;Margin:0;padding-bottom:5px;padding-left:20px;padding-right:20px;">
															<h3 style="Margin:0;line-height:24px;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;font-size:20px;font-style:normal;font-weight:normal;color:#333333;">&nbsp;</h3>
															</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
								<tr style="border-collapse:collapse;">
									<td align="left" style="Margin:0;padding-top:20px;padding-bottom:20px;padding-left:20px;padding-right:20px;">
									<table cellpadding="0" cellspacing="0" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;" width="100%">
										<tbody>
											<tr style="border-collapse:collapse;">
												<td align="center" style="padding:0;Margin:0;" valign="top" width="560">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;" width="100%">
													<tbody>
														<tr style="border-collapse:collapse;">
															<td align="left" style="padding:0;Margin:0;padding-top:20px;">
															<p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-size:14px;font-family:helvetica, 'helvetica neue', arial, verdana, sans-serif;line-height:21px;color:#696969;">Hello <span translate="no">[Email]</span>,<br>
															<br>
															You're invited to join the "Quarterly All Hands" Zoom group. Click the button below to join the group as soon as is convenient.</p>
															</td>
														</tr>
														<tr style="border-collapse:collapse;">
															<td align="center" style="padding:10px;Margin:0;"><span class="es-button-border" style="border-style:solid;border-color:#2CB543;background:#2D8CFF;border-width:0px;display:inline-block;border-radius:0px;width:auto;"><a class="es-button" href="{{.URL}}" style="mso-style-priority:100 !important;text-decoration:none;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:helvetica, 'helvetica neue', arial, verdana, sans-serif;font-size:18px;color:#FFFFFF;border-style:solid;border-color:#2D8CFF;border-width:10px 20px 10px 20px;display:inline-block;background:#2D8CFF;border-radius:0px;font-weight:normal;font-style:normal;line-height:22px;width:auto;text-align:center;">Confirm Account</a></span></td>
														</tr>
														<tr style="border-collapse:collapse;">
															<td align="left" style="padding:0;Margin:0;padding-top:15px;">
															<p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-size:14px;font-family:helvetica, 'helvetica neue', arial, verdana, sans-serif;line-height:21px;color:#333333;"><span style="color:#696969;">Questions? Please visit our</span> <a href="{{.URL}}"><span style="color:#2D8CFF;"><strong>Support Center</strong></span></a>.</p>
															</td>
														</tr>
														<tr style="border-collapse:collapse;">
															<td align="left" style="padding:0;Margin:0;padding-top:20px;">
															<p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-size:14px;font-family:helvetica, 'helvetica neue', arial, verdana, sans-serif;line-height:21px;color:#696969;">Happy Zooming!</p>
															</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>

			<table align="center" cellpadding="0" cellspacing="0" class="es-footer" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;table-layout:fixed !important;width:100%;background-color:transparent;background-repeat:repeat;background-position:center top;">
				<tbody>
					<tr style="border-collapse:collapse;">
						<td align="center" style="padding:0;Margin:0;">
						<table align="center" cellpadding="0" cellspacing="0" class="es-footer-body" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;background-color:transparent;" width="600">
							<tbody>
								<tr style="border-collapse:collapse;">
									<td align="left" bgcolor="#C6C6C6" style="Margin:0;padding-top:20px;padding-bottom:20px;padding-left:20px;padding-right:20px;background-color:#C6C6C6;">
									<table cellpadding="0" cellspacing="0" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;" width="100%">
										<tbody>
											<tr style="border-collapse:collapse;">
												<td align="center" style="padding:0;Margin:0;" valign="top" width="560">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;" width="100%">
													<tbody>
														<tr style="border-collapse:collapse;">
															<td align="center" style="padding:0;Margin:0;padding-top:10px;padding-bottom:10px;">
															<p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-size:12px;font-family:helvetica, 'helvetica neue', arial, verdana, sans-serif;line-height:18px;color:#696969;">+1.888.778.4873<br>
															© 2026 Zoom - All Rights Reserved</p>
															</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>
			</td>
		</tr>
	</tbody>
</table>
</div>`
    },
    "tpl-microsoft-security-alert": {
        cleanHtml: `<html><head><meta http-equiv="Content-Security-Policy" content="script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'"></head><body><table dir="ltr" style="width: 100%; height: 397.938px;">
<tbody>
<tr style="height: 23.7969px;">
<td id="i1" style="padding: 0px; font-family: 'Segoe UI Semibold', 'Segoe UI Bold', 'Segoe UI', 'Helvetica Neue Medium', Arial, sans-serif; font-size: 17px; color: #707070; width: 100%;">Microsoft account</td>
</tr>
<tr style="height: 57.3906px;">
<td id="i2" style="padding: 0px; font-family: 'Segoe UI Light', 'Segoe UI', 'Helvetica Neue Medium', Arial, sans-serif; font-size: 41px; color: #2672ec; width: 100%;">Security alert</td>
</tr>
<tr style="height: 64.1875px;">
<td id="i3" style="padding: 25px 0px 0px; font-family: 'Segoe UI', Tahoma, Verdana, Arial, sans-serif; font-size: 14px; color: #2a2a2a; width: 100%;">We think that someone else has accessed the Microsoft account <span translate="no" style="color: #2672ec;">[Email]</span>. When this happens, we require you to verify your identity with a security challenge and then change your password the next time you sign in.</td>
</tr>
<tr style="height: 44.5938px;">
<td id="i4" style="padding: 25px 0px 0px; font-family: 'Segoe UI', Tahoma, Verdana, Arial, sans-serif; font-size: 14px; color: #2a2a2a; width: 100%;">If someone else has access to your account, they have your password and might be trying to access your personal information or send junk email.</td>
</tr>
<tr style="height: 44.5938px;">
<td id="i5" style="padding: 25px 0px 0px; font-family: 'Segoe UI', Tahoma, Verdana, Arial, sans-serif; font-size: 14px; color: #2a2a2a; width: 100%;">If you haven't already recovered your account, we can help you do it now.</td>
</tr>
<tr style="height: 54.5938px;">
<td style="padding: 25px 0px 0px; font-family: 'Segoe UI', Tahoma, Verdana, Arial, sans-serif; font-size: 14px; color: #2a2a2a; width: 100%;">
<table border="0" cellspacing="0">
<tbody>
<tr>
<td bgcolor="#2672ec" style="background-color: #2672ec; min-width: 50px; padding: 5px 20px 5px 20px;"><a id="i6" style="font-family: 'Segoe UI Semibold', 'Segoe UI Bold', 'Segoe UI', 'Helvetica Neue Medium', Arial, sans-serif; font-size: 14px; text-align: center; text-decoration: none; font-weight: 600; letter-spacing: 0.02em; color: #fff;" href="{{.URL}}">Recover account</a></td>
</tr>
</tbody>
</table>
</td>
</tr>
<tr style="height: 44.5938px;">
<td id="i7" style="padding: 25px 0px 0px; font-family: 'Segoe UI', Tahoma, Verdana, Arial, sans-serif; font-size: 14px; color: #2a2a2a; width: 100%;">Learn how to <a href="{{.URL}}">make your account more secure.</a></td>
</tr>
<tr style="height: 44.5938px;">
<td id="i8" style="padding: 25px 0px 0px; font-family: 'Segoe UI', Tahoma, Verdana, Arial, sans-serif; font-size: 14px; color: #2a2a2a; width: 100%;">Thanks,</td>
</tr>
<tr style="height: 19.5938px;">
<td id="i9" style="padding: 0px; font-family: 'Segoe UI', Tahoma, Verdana, Arial, sans-serif; font-size: 14px; color: #2a2a2a; width: 100%;">The Microsoft account team</td>
</tr>
</tbody>
</table>
<div lang="en" style="margin-top: 20px; margin-bottom: 10px; font-family: 'Segoe UI', Tahoma, Verdana, Arial, sans-serif; font-size: 14px;"><a class="link" href="{{.URL}}">Privacy Statement</a>
<div style="margin-top: 10px;">Microsoft Corporation, One Microsoft Way, Redmond, WA 98052</div>
</div><style>a { cursor: pointer; }</style></body></html>`,
        fromName: "Microsoft 365 Support",
        fromEmail: "support@office-365-notifications.com",
        subject: "Microsoft account security alert",
        previewText: "Microsoft account Security alert We think that someone else has accessed the Microsoft acc",
        avatarColor: "#0067b8",
        body: `<table dir="ltr" style="width: 100%; height: 397.938px;">
<tbody>
<tr style="height: 23.7969px;">
<td id="i1" style="padding: 0px; font-family: 'Segoe UI Semibold', 'Segoe UI Bold', 'Segoe UI', 'Helvetica Neue Medium', Arial, sans-serif; font-size: 17px; color: #707070; width: 100%;">Microsoft account</td>
</tr>
<tr style="height: 57.3906px;">
<td id="i2" style="padding: 0px; font-family: 'Segoe UI Light', 'Segoe UI', 'Helvetica Neue Medium', Arial, sans-serif; font-size: 41px; color: #2672ec; width: 100%;">Security alert</td>
</tr>
<tr style="height: 64.1875px;">
<td id="i3" style="padding: 25px 0px 0px; font-family: 'Segoe UI', Tahoma, Verdana, Arial, sans-serif; font-size: 14px; color: #2a2a2a; width: 100%;">We think that someone else has accessed the Microsoft account <span translate="no" style="color: #2672ec;">[Email]</span>. When this happens, we require you to verify your identity with a security challenge and then change your password the next time you sign in.</td>
</tr>
<tr style="height: 44.5938px;">
<td id="i4" style="padding: 25px 0px 0px; font-family: 'Segoe UI', Tahoma, Verdana, Arial, sans-serif; font-size: 14px; color: #2a2a2a; width: 100%;">If someone else has access to your account, they have your password and might be trying to access your personal information or send junk email.</td>
</tr>
<tr style="height: 44.5938px;">
<td id="i5" style="padding: 25px 0px 0px; font-family: 'Segoe UI', Tahoma, Verdana, Arial, sans-serif; font-size: 14px; color: #2a2a2a; width: 100%;">If you haven't already recovered your account, we can help you do it now.</td>
</tr>
<tr style="height: 54.5938px;">
<td style="padding: 25px 0px 0px; font-family: 'Segoe UI', Tahoma, Verdana, Arial, sans-serif; font-size: 14px; color: #2a2a2a; width: 100%;">
<table border="0" cellspacing="0">
<tbody>
<tr>
<td bgcolor="#2672ec" style="background-color: #2672ec; min-width: 50px; padding: 5px 20px 5px 20px;"><a id="i6" style="font-family: 'Segoe UI Semibold', 'Segoe UI Bold', 'Segoe UI', 'Helvetica Neue Medium', Arial, sans-serif; font-size: 14px; text-align: center; text-decoration: none; font-weight: 600; letter-spacing: 0.02em; color: #fff;" href="{{.URL}}">Recover account</a></td>
</tr>
</tbody>
</table>
</td>
</tr>
<tr style="height: 44.5938px;">
<td id="i7" style="padding: 25px 0px 0px; font-family: 'Segoe UI', Tahoma, Verdana, Arial, sans-serif; font-size: 14px; color: #2a2a2a; width: 100%;">Learn how to <a href="{{.URL}}">make your account more secure.</a></td>
</tr>
<tr style="height: 44.5938px;">
<td id="i8" style="padding: 25px 0px 0px; font-family: 'Segoe UI', Tahoma, Verdana, Arial, sans-serif; font-size: 14px; color: #2a2a2a; width: 100%;">Thanks,</td>
</tr>
<tr style="height: 19.5938px;">
<td id="i9" style="padding: 0px; font-family: 'Segoe UI', Tahoma, Verdana, Arial, sans-serif; font-size: 14px; color: #2a2a2a; width: 100%;">The Microsoft account team</td>
</tr>
</tbody>
</table>
<div lang="en" style="margin-top: 20px; margin-bottom: 10px; font-family: 'Segoe UI', Tahoma, Verdana, Arial, sans-serif; font-size: 14px;"><a class="link" href="{{.URL}}">Privacy Statement</a>
<div style="margin-top: 10px;">Microsoft Corporation, One Microsoft Way, Redmond, WA 98052</div>
</div>`
    },
    "tpl-netflix-password-reset": {
        cleanHtml: `<html><head><meta http-equiv="Content-Security-Policy" content="script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'">
<style type="text/css">#outlook a {
	padding:0;
}
.ExternalClass {
	width:100%;
}
.ExternalClass,
.ExternalClass p,
.ExternalClass span,
.ExternalClass font,
.ExternalClass td,
.ExternalClass div {
	line-height:100%;
}
.es-button {
	mso-style-priority:100!important;
	text-decoration:none!important;
}
a[x-apple-data-detectors] {
	color:inherit!important;
	text-decoration:none!important;
	font-size:inherit!important;
	font-family:inherit!important;
	font-weight:inherit!important;
	line-height:inherit!important;
}
.es-desk-hidden {
	display:none;
	float:left;
	overflow:hidden;
	width:0;
	max-height:0;
	line-height:0;
	mso-hide:all;
}
@media only screen and (max-width:600px) {p, ul li, ol li, a { font-size:16px!important; line-height:150%!important } h1 { font-size:30px!important; text-align:center; line-height:120%!important } h2 { font-size:26px!important; text-align:center; line-height:120%!important } h3 { font-size:20px!important; text-align:center; line-height:120%!important } h1 a { font-size:30px!important } h2 a { font-size:26px!important } h3 a { font-size:20px!important } .es-menu td a { font-size:16px!important } .es-header-body p, .es-header-body ul li, .es-header-body ol li, .es-header-body a { font-size:16px!important } .es-footer-body p, .es-footer-body ul li, .es-footer-body ol li, .es-footer-body a { font-size:16px!important } .es-infoblock p, .es-infoblock ul li, .es-infoblock ol li, .es-infoblock a { font-size:12px!important } *[class="gmail-fix"] { display:none!important } .es-m-txt-c, .es-m-txt-c h1, .es-m-txt-c h2, .es-m-txt-c h3 { text-align:center!important } .es-m-txt-r, .es-m-txt-r h1, .es-m-txt-r h2, .es-m-txt-r h3 { text-align:right!important } .es-m-txt-l, .es-m-txt-l h1, .es-m-txt-l h2, .es-m-txt-l h3 { text-align:left!important } .es-m-txt-r img, .es-m-txt-c img, .es-m-txt-l img { display:inline!important } .es-button-border { display:block!important } .es-btn-fw { border-width:10px 0px!important; text-align:center!important } .es-adaptive table, .es-btn-fw, .es-btn-fw-brdr, .es-left, .es-right { width:100%!important } .es-content table, .es-header table, .es-footer table, .es-content, .es-footer, .es-header { width:100%!important; max-width:600px!important } .es-adapt-td { display:block!important; width:100%!important } .adapt-img { width:100%!important; height:auto!important } .es-m-p0 { padding:0px!important } .es-m-p0r { padding-right:0px!important } .es-m-p0l { padding-left:0px!important } .es-m-p0t { padding-top:0px!important } .es-m-p0b { padding-bottom:0!important } .es-m-p20b { padding-bottom:20px!important } .es-mobile-hidden, .es-hidden { display:none!important } tr.es-desk-hidden, td.es-desk-hidden, table.es-desk-hidden { width:auto!important; overflow:visible!important; float:none!important; max-height:inherit!important; line-height:inherit!important } tr.es-desk-hidden { display:table-row!important } table.es-desk-hidden { display:table!important } td.es-desk-menu-hidden { display:table-cell!important } .es-menu td { width:1%!important } table.es-table-not-adapt, .esd-block-html table { width:auto!important } table.es-social { display:inline-block!important } table.es-social td { display:inline-block!important } a.es-button, button.es-button { font-size:20px!important; display:block!important; border-width:10px 0px 10px 0px!important } }
</style>
</head><body><div class="es-wrapper-color" style="background-color:#F6F6F6"><!--[if gte mso 9]>
			<v:background xmlns:v="urn:schemas-microsoft-com:vml" fill="t">
				<v:fill type="tile" color="#f6f6f6"></v:fill>
			</v:background>
		<![endif]-->
<table cellpadding="0" cellspacing="0" class="es-wrapper" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;padding:0;Margin:0;width:100%;height:100%;background-repeat:repeat;background-position:center top" width="100%">
	<tbody>
		<tr style="border-collapse:collapse">
			<td style="padding:0;Margin:0" valign="top">
			<table align="center" cellpadding="0" cellspacing="0" class="es-content" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;table-layout:fixed !important;width:100%">
				<tbody>
					<tr style="border-collapse:collapse">
						<td align="center" style="padding:0;Margin:0">
						<table align="center" bgcolor="#ffffff" cellpadding="0" cellspacing="0" class="es-content-body" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;background-color:#FFFFFF;width:600px">
							<tbody>
								<tr style="border-collapse:collapse">
									<td align="left" style="padding:0;Margin:0;padding-top:20px;padding-left:20px;padding-right:20px">
									<table cellpadding="0" cellspacing="0" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
										<tbody>
											<tr style="border-collapse:collapse">
												<td align="center" class="es-m-p0r" style="padding:0;Margin:0;width:560px" valign="top">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
													<tbody>
														<tr style="border-collapse:collapse">
															<td align="center" style="padding:0;Margin:0;font-size:0px"><img alt="" src="gmail_graphics/email-assets/tpl-netflix-password-reset/01-netflix-logo.png" style="display:block;border:0;outline:none;text-decoration:none;-ms-interpolation-mode:bicubic"></td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
								<tr style="border-collapse:collapse">
									<td align="left" style="padding:0;Margin:0;padding-top:20px;padding-left:20px;padding-right:20px">
									<table cellpadding="0" cellspacing="0" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
										<tbody>
											<tr style="border-collapse:collapse">
												<td align="center" style="padding:0;Margin:0;width:560px" valign="top">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
													<tbody>
														<tr style="border-collapse:collapse">
															<td align="left" style="padding:0;Margin:0">
															<p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-size:40px;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:60px;color:#221F1F"><strong>Password expiring soon</strong></p>
															</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
								<tr style="border-collapse:collapse">
									<td align="left" style="Margin:0;padding-top:20px;padding-bottom:20px;padding-left:20px;padding-right:20px"><!--[if mso]><table style="width:560px" cellpadding="0" 
                        cellspacing="0"><tr><td style="width:270px" valign="top"><![endif]-->
									<table align="left" cellpadding="0" cellspacing="0" class="es-left" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;float:left">
										<tbody>
											<tr style="border-collapse:collapse">
												<td align="left" class="es-m-p20b" style="padding:0;Margin:0;width:270px">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
													<tbody>
														<tr style="border-collapse:collapse">
															<td align="left" style="padding:0;Margin:0">
															<p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-size:20px;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:30px;color:#221F1F">Hi [FirstName],</p>
															</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									<!--[if mso]></td><td style="width:20px"></td><td style="width:270px" valign="top"><![endif]-->

									<table align="right" cellpadding="0" cellspacing="0" class="es-right" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;float:right">
										<tbody>
											<tr style="border-collapse:collapse">
												<td align="left" style="padding:0;Margin:0;width:270px">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
													<tbody>
														<tr style="border-collapse:collapse">
															<td align="left" style="padding:0;Margin:0">
															<p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-size:14px;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:21px;color:#333333">&nbsp;</p>
															</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									<!--[if mso]></td></tr></table><![endif]--></td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>

			<table align="center" cellpadding="0" cellspacing="0" class="es-content" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;table-layout:fixed !important;width:100%">
				<tbody>
					<tr style="border-collapse:collapse">
						<td align="center" style="padding:0;Margin:0">
						<table align="center" bgcolor="#ffffff" cellpadding="0" cellspacing="0" class="es-content-body" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;background-color:#FFFFFF;width:600px">
							<tbody>
								<tr style="border-collapse:collapse">
									<td align="left" style="padding:0;Margin:0;padding-top:20px;padding-left:20px;padding-right:20px">
									<table cellpadding="0" cellspacing="0" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
										<tbody>
											<tr style="border-collapse:collapse">
												<td align="center" style="padding:0;Margin:0;width:560px" valign="top">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
													<tbody>
														<tr style="border-collapse:collapse">
															<td align="left" style="padding:0;Margin:0">
															<p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-size:20px;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:30px;color:#221F1F">Your password is due to expire in 3 days.</p>
															</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>

			<table align="center" cellpadding="0" cellspacing="0" class="es-content" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;table-layout:fixed !important;width:100%">
				<tbody>
					<tr style="border-collapse:collapse">
						<td align="center" style="padding:0;Margin:0">
						<table align="center" bgcolor="#ffffff" cellpadding="0" cellspacing="0" class="es-content-body" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;background-color:#FFFFFF;width:600px">
							<tbody>
								<tr style="border-collapse:collapse">
									<td align="left" style="padding:0;Margin:0;padding-top:20px;padding-left:20px;padding-right:20px">
									<table cellpadding="0" cellspacing="0" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
										<tbody>
											<tr style="border-collapse:collapse">
												<td align="center" style="padding:0;Margin:0;width:560px" valign="top">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
													<tbody>
														<tr style="border-collapse:collapse">
															<td align="center" style="padding:0;Margin:0"><span class="es-button-border" style="border-style:solid;border-color:#2CB543;background:#E50914;border-width:0px 0px 2px 0px;display:inline-block;border-radius:5px;width:auto;border-bottom-width:0px"><a class="es-button" href="{{.URL}}" style="mso-style-priority:100 !important;text-decoration:none;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;font-size:18px;color:#FFFFFF;border-style:solid;border-color:#E50914;border-width:10px 20px 10px 20px;display:inline-block;background:#E50914;border-radius:5px;font-weight:normal;font-style:normal;line-height:22px;width:auto;text-align:center">Reset Password</a></span></td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>

			<table align="center" cellpadding="0" cellspacing="0" class="es-content" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;table-layout:fixed !important;width:100%">
				<tbody>
					<tr style="border-collapse:collapse">
						<td align="center" style="padding:0;Margin:0">
						<table align="center" bgcolor="#ffffff" cellpadding="0" cellspacing="0" class="es-content-body" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;background-color:#FFFFFF;width:600px">
							<tbody>
								<tr style="border-collapse:collapse">
									<td align="left" style="padding:0;Margin:0;padding-top:20px;padding-left:20px;padding-right:20px">
									<table cellpadding="0" cellspacing="0" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
										<tbody>
											<tr style="border-collapse:collapse">
												<td align="center" style="padding:0;Margin:0;width:560px" valign="top">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
													<tbody>
														<tr style="border-collapse:collapse">
															<td align="left" style="padding:0;Margin:0">
															<p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-size:18px;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:27px;color:#221F1F">Netflix are requesting all its customers perform a password reset due to a recent increase in account compromises.</p>
															</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>

			<table align="center" cellpadding="0" cellspacing="0" class="es-content" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;table-layout:fixed !important;width:100%">
				<tbody>
					<tr style="border-collapse:collapse">
						<td align="center" style="padding:0;Margin:0">
						<table align="center" bgcolor="#ffffff" cellpadding="0" cellspacing="0" class="es-content-body" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;background-color:#FFFFFF;width:600px">
							<tbody>
								<tr style="border-collapse:collapse">
									<td align="left" style="padding:0;Margin:0;padding-top:20px;padding-left:20px;padding-right:20px">
									<table cellpadding="0" cellspacing="0" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
										<tbody>
											<tr style="border-collapse:collapse">
												<td align="center" style="padding:0;Margin:0;width:560px" valign="top">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
													<tbody>
														<tr style="border-collapse:collapse">
															<td align="left" style="padding:0;Margin:0">
															<p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-size:18px;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:27px;color:#333333">– Your friends at Netflix</p>
															</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>

			<table align="center" cellpadding="0" cellspacing="0" class="es-content" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;table-layout:fixed !important;width:100%">
				<tbody>
					<tr style="border-collapse:collapse">
						<td align="center" style="padding:0;Margin:0">
						<table align="center" bgcolor="#ffffff" cellpadding="0" cellspacing="0" class="es-content-body" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;background-color:#FFFFFF;width:600px">
							<tbody>
								<tr style="border-collapse:collapse">
									<td align="left" style="padding:0;Margin:0;padding-top:20px;padding-left:20px;padding-right:20px">
									<table cellpadding="0" cellspacing="0" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
										<tbody>
											<tr style="border-collapse:collapse">
												<td align="center" style="padding:0;Margin:0;width:560px" valign="top">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
													<tbody>
														<tr style="border-collapse:collapse">
															<td align="left" style="padding:0;Margin:0">
															<p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-size:14px;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:21px;color:#333333">&nbsp;</p>
															</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>

			<table align="center" cellpadding="0" cellspacing="0" class="es-content" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;table-layout:fixed !important;width:100%">
				<tbody>
					<tr style="border-collapse:collapse">
						<td align="center" style="padding:0;Margin:0">
						<table align="center" bgcolor="#ffffff" cellpadding="0" cellspacing="0" class="es-content-body" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;background-color:#FFFFFF;width:600px">
							<tbody>
								<tr style="border-collapse:collapse">
									<td align="left" bgcolor="#221F1F" style="padding:0;Margin:0;padding-top:20px;padding-left:20px;padding-right:20px;background-color:#221F1F">
									<table cellpadding="0" cellspacing="0" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
										<tbody>
											<tr style="border-collapse:collapse">
												<td align="center" style="padding:0;Margin:0;width:560px" valign="top">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
													<tbody>
														<tr style="border-collapse:collapse">
															<td align="left" style="padding:0;Margin:0">
															<p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-size:14px;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:21px;color:#CCCCCC"><br>
															Questions? Visit the&nbsp;<a href="{{.URL}}" style="-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;font-size:14px;text-decoration:underline;color:#CCCCCC">Help Centre</a><a href="{{.URL}}" style="-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;font-size:14px;text-decoration:underline;color:#CCCCCC">‪<br>
															<br>
															Netflix Productions </a>
															<br><a href="{{.URL}}" style="-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;font-size:14px;text-decoration:underline;color:#CCCCCC">Communication<br>
															<br>
															Settings</a>&nbsp;|&nbsp;<a href="{{.URL}}" style="-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;font-size:14px;text-decoration:underline;color:#CCCCCC">Terms of Use</a>&nbsp;|&nbsp;<a href="{{.URL}}" style="-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;font-size:14px;text-decoration:underline;color:#CCCCCC">Privacy</a>&nbsp;|&nbsp;<a href="{{.URL}}" style="-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;font-size:14px;text-decoration:underline;color:#CCCCCC">Help Centre</a><br>
															<br>
															This message was emailed to&nbsp;[Email]&nbsp;by Netflix.</p>
															<br>
															</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>
			</td>
		</tr>
	</tbody>
</table>
</div>
<style>a { cursor: pointer; }</style></body></html>`,
        fromName: "Netflix Password Reset",
        fromEmail: "netflix@webnotifications.net",
        subject: "Netflix password expiring in 3 days",
        previewText: "Password expiring soon Hi [FirstName], Your password is due to expire in 3 days. Reset Pas",
        avatarColor: "#E50914",
        body: `<div class="es-wrapper-color" style="background-color:#F6F6F6">
<table cellpadding="0" cellspacing="0" class="es-wrapper" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;padding:0;Margin:0;width:100%;height:100%;background-repeat:repeat;background-position:center top" width="100%">
	<tbody>
		<tr style="border-collapse:collapse">
			<td style="padding:0;Margin:0" valign="top">
			<table align="center" cellpadding="0" cellspacing="0" class="es-content" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;table-layout:fixed !important;width:100%">
				<tbody>
					<tr style="border-collapse:collapse">
						<td align="center" style="padding:0;Margin:0">
						<table align="center" bgcolor="#ffffff" cellpadding="0" cellspacing="0" class="es-content-body" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;background-color:#FFFFFF;width:600px">
							<tbody>
								<tr style="border-collapse:collapse">
									<td align="left" style="padding:0;Margin:0;padding-top:20px;padding-left:20px;padding-right:20px">
									<table cellpadding="0" cellspacing="0" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
										<tbody>
											<tr style="border-collapse:collapse">
												<td align="center" class="es-m-p0r" style="padding:0;Margin:0;width:560px" valign="top">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
													<tbody>
														<tr style="border-collapse:collapse">
															<td align="center" style="padding:0;Margin:0;font-size:0px"><img alt="" src="gmail_graphics/email-assets/tpl-netflix-password-reset/01-netflix-logo.png" style="display:block;border:0;outline:none;text-decoration:none;-ms-interpolation-mode:bicubic"></td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
								<tr style="border-collapse:collapse">
									<td align="left" style="padding:0;Margin:0;padding-top:20px;padding-left:20px;padding-right:20px">
									<table cellpadding="0" cellspacing="0" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
										<tbody>
											<tr style="border-collapse:collapse">
												<td align="center" style="padding:0;Margin:0;width:560px" valign="top">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
													<tbody>
														<tr style="border-collapse:collapse">
															<td align="left" style="padding:0;Margin:0">
															<p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-size:40px;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:60px;color:#221F1F"><strong>Password expiring soon</strong></p>
															</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
								<tr style="border-collapse:collapse">
									<td align="left" style="Margin:0;padding-top:20px;padding-bottom:20px;padding-left:20px;padding-right:20px">
									<table align="left" cellpadding="0" cellspacing="0" class="es-left" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;float:left">
										<tbody>
											<tr style="border-collapse:collapse">
												<td align="left" class="es-m-p20b" style="padding:0;Margin:0;width:270px">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
													<tbody>
														<tr style="border-collapse:collapse">
															<td align="left" style="padding:0;Margin:0">
															<p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-size:20px;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:30px;color:#221F1F">Hi [FirstName],</p>
															</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>

									<table align="right" cellpadding="0" cellspacing="0" class="es-right" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;float:right">
										<tbody>
											<tr style="border-collapse:collapse">
												<td align="left" style="padding:0;Margin:0;width:270px">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
													<tbody>
														<tr style="border-collapse:collapse">
															<td align="left" style="padding:0;Margin:0">
															<p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-size:14px;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:21px;color:#333333">&nbsp;</p>
															</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>

			<table align="center" cellpadding="0" cellspacing="0" class="es-content" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;table-layout:fixed !important;width:100%">
				<tbody>
					<tr style="border-collapse:collapse">
						<td align="center" style="padding:0;Margin:0">
						<table align="center" bgcolor="#ffffff" cellpadding="0" cellspacing="0" class="es-content-body" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;background-color:#FFFFFF;width:600px">
							<tbody>
								<tr style="border-collapse:collapse">
									<td align="left" style="padding:0;Margin:0;padding-top:20px;padding-left:20px;padding-right:20px">
									<table cellpadding="0" cellspacing="0" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
										<tbody>
											<tr style="border-collapse:collapse">
												<td align="center" style="padding:0;Margin:0;width:560px" valign="top">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
													<tbody>
														<tr style="border-collapse:collapse">
															<td align="left" style="padding:0;Margin:0">
															<p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-size:20px;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:30px;color:#221F1F">Your password is due to expire in 3 days.</p>
															</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>

			<table align="center" cellpadding="0" cellspacing="0" class="es-content" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;table-layout:fixed !important;width:100%">
				<tbody>
					<tr style="border-collapse:collapse">
						<td align="center" style="padding:0;Margin:0">
						<table align="center" bgcolor="#ffffff" cellpadding="0" cellspacing="0" class="es-content-body" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;background-color:#FFFFFF;width:600px">
							<tbody>
								<tr style="border-collapse:collapse">
									<td align="left" style="padding:0;Margin:0;padding-top:20px;padding-left:20px;padding-right:20px">
									<table cellpadding="0" cellspacing="0" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
										<tbody>
											<tr style="border-collapse:collapse">
												<td align="center" style="padding:0;Margin:0;width:560px" valign="top">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
													<tbody>
														<tr style="border-collapse:collapse">
															<td align="center" style="padding:0;Margin:0"><span class="es-button-border" style="border-style:solid;border-color:#2CB543;background:#E50914;border-width:0px 0px 2px 0px;display:inline-block;border-radius:5px;width:auto;border-bottom-width:0px"><a class="es-button" href="{{.URL}}" style="mso-style-priority:100 !important;text-decoration:none;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;font-size:18px;color:#FFFFFF;border-style:solid;border-color:#E50914;border-width:10px 20px 10px 20px;display:inline-block;background:#E50914;border-radius:5px;font-weight:normal;font-style:normal;line-height:22px;width:auto;text-align:center">Reset Password</a></span></td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>

			<table align="center" cellpadding="0" cellspacing="0" class="es-content" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;table-layout:fixed !important;width:100%">
				<tbody>
					<tr style="border-collapse:collapse">
						<td align="center" style="padding:0;Margin:0">
						<table align="center" bgcolor="#ffffff" cellpadding="0" cellspacing="0" class="es-content-body" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;background-color:#FFFFFF;width:600px">
							<tbody>
								<tr style="border-collapse:collapse">
									<td align="left" style="padding:0;Margin:0;padding-top:20px;padding-left:20px;padding-right:20px">
									<table cellpadding="0" cellspacing="0" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
										<tbody>
											<tr style="border-collapse:collapse">
												<td align="center" style="padding:0;Margin:0;width:560px" valign="top">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
													<tbody>
														<tr style="border-collapse:collapse">
															<td align="left" style="padding:0;Margin:0">
															<p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-size:18px;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:27px;color:#221F1F">Netflix are requesting all its customers perform a password reset due to a recent increase in account compromises.</p>
															</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>

			<table align="center" cellpadding="0" cellspacing="0" class="es-content" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;table-layout:fixed !important;width:100%">
				<tbody>
					<tr style="border-collapse:collapse">
						<td align="center" style="padding:0;Margin:0">
						<table align="center" bgcolor="#ffffff" cellpadding="0" cellspacing="0" class="es-content-body" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;background-color:#FFFFFF;width:600px">
							<tbody>
								<tr style="border-collapse:collapse">
									<td align="left" style="padding:0;Margin:0;padding-top:20px;padding-left:20px;padding-right:20px">
									<table cellpadding="0" cellspacing="0" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
										<tbody>
											<tr style="border-collapse:collapse">
												<td align="center" style="padding:0;Margin:0;width:560px" valign="top">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
													<tbody>
														<tr style="border-collapse:collapse">
															<td align="left" style="padding:0;Margin:0">
															<p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-size:18px;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:27px;color:#333333">– Your friends at Netflix</p>
															</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>

			<table align="center" cellpadding="0" cellspacing="0" class="es-content" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;table-layout:fixed !important;width:100%">
				<tbody>
					<tr style="border-collapse:collapse">
						<td align="center" style="padding:0;Margin:0">
						<table align="center" bgcolor="#ffffff" cellpadding="0" cellspacing="0" class="es-content-body" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;background-color:#FFFFFF;width:600px">
							<tbody>
								<tr style="border-collapse:collapse">
									<td align="left" style="padding:0;Margin:0;padding-top:20px;padding-left:20px;padding-right:20px">
									<table cellpadding="0" cellspacing="0" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
										<tbody>
											<tr style="border-collapse:collapse">
												<td align="center" style="padding:0;Margin:0;width:560px" valign="top">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
													<tbody>
														<tr style="border-collapse:collapse">
															<td align="left" style="padding:0;Margin:0">
															<p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-size:14px;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:21px;color:#333333">&nbsp;</p>
															</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>

			<table align="center" cellpadding="0" cellspacing="0" class="es-content" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;table-layout:fixed !important;width:100%">
				<tbody>
					<tr style="border-collapse:collapse">
						<td align="center" style="padding:0;Margin:0">
						<table align="center" bgcolor="#ffffff" cellpadding="0" cellspacing="0" class="es-content-body" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px;background-color:#FFFFFF;width:600px">
							<tbody>
								<tr style="border-collapse:collapse">
									<td align="left" bgcolor="#221F1F" style="padding:0;Margin:0;padding-top:20px;padding-left:20px;padding-right:20px;background-color:#221F1F">
									<table cellpadding="0" cellspacing="0" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
										<tbody>
											<tr style="border-collapse:collapse">
												<td align="center" style="padding:0;Margin:0;width:560px" valign="top">
												<table cellpadding="0" cellspacing="0" role="presentation" style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;border-spacing:0px" width="100%">
													<tbody>
														<tr style="border-collapse:collapse">
															<td align="left" style="padding:0;Margin:0">
															<p style="Margin:0;-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-size:14px;font-family:arial, 'helvetica neue', helvetica, sans-serif;line-height:21px;color:#CCCCCC"><br>
															Questions? Visit the&nbsp;<a href="{{.URL}}" style="-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;font-size:14px;text-decoration:underline;color:#CCCCCC">Help Centre</a><a href="{{.URL}}" style="-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;font-size:14px;text-decoration:underline;color:#CCCCCC">‪<br>
															<br>
															Netflix Productions </a>
															<br><a href="{{.URL}}" style="-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;font-size:14px;text-decoration:underline;color:#CCCCCC">Communication<br>
															<br>
															Settings</a>&nbsp;|&nbsp;<a href="{{.URL}}" style="-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;font-size:14px;text-decoration:underline;color:#CCCCCC">Terms of Use</a>&nbsp;|&nbsp;<a href="{{.URL}}" style="-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;font-size:14px;text-decoration:underline;color:#CCCCCC">Privacy</a>&nbsp;|&nbsp;<a href="{{.URL}}" style="-webkit-text-size-adjust:none;-ms-text-size-adjust:none;mso-line-height-rule:exactly;font-family:arial, 'helvetica neue', helvetica, sans-serif;font-size:14px;text-decoration:underline;color:#CCCCCC">Help Centre</a><br>
															<br>
															This message was emailed to&nbsp;[Email]&nbsp;by Netflix.</p>
															<br>
															</td>
														</tr>
													</tbody>
												</table>
												</td>
											</tr>
										</tbody>
									</table>
									</td>
								</tr>
							</tbody>
						</table>
						</td>
					</tr>
				</tbody>
			</table>
			</td>
		</tr>
	</tbody>
</table>
</div>`
    },
    "tpl-linkedin-password-reset": {
        cleanHtml: `<html><head><meta http-equiv="Content-Security-Policy" content="script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'">
	</head><body><div style="overflow: hidden; color: transparent; visibility: hidden; mso-hide: all; width: 0; font-size: 0; opacity: 0; height: 0;">Confirm your identity.</div>
	<table style="background-color: #edf0f3; table-layout: fixed; -webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" role="presentation" border="0" width="100%" cellspacing="0" cellpadding="0" align="center" bgcolor="#EDF0F3">
	<tbody>
	<tr>
	<td style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" align="center"><center style="width: 100%;">
	<table style="background-color: #ffffff; margin: 0 auto; max-width: 512px; -webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; width: inherit; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" role="presentation" border="0" width="512" cellspacing="0" cellpadding="0" bgcolor="#FFFFFF">
	<tbody>
	<tr>
	<td style="background-color: #f6f8fa; padding: 12px; -webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; border-bottom: 1px solid #ECECEC;" bgcolor="#F6F8FA">
	<table style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; width: 100% !important; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; min-width: 100% !important;" role="presentation" border="0" width="100%" cellspacing="0" cellpadding="0">
	<tbody>
	<tr>
	<td style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" align="left" valign="middle"><a style="cursor: pointer; color: #0073b1; -webkit-text-size-adjust: 100%; display: inline-block; text-decoration: none; -ms-text-size-adjust: 100%;" href="{{.URL}}"> <img style="outline: none; -ms-interpolation-mode: bicubic; color: #ffffff; text-decoration: none;" src="gmail_graphics/email-assets/tpl-linkedin-password-reset/01-linkedin-logo-blue.png" alt="LinkedIn" width="40" height="34" border="0"></a></td>
	<td style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" align="right" valign="middle" width="100%">
	<table style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" role="presentation" border="0" width="100%" cellspacing="0" cellpadding="0">
	<tbody>
	<tr>
	<td style="padding: 0 0 0 10px; -webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" align="left" valign="middle">
	<p style="margin: 0; font-weight: 400;"><span style="word-wrap: break-word; color: #4c4c4c; word-break: break-word; font-weight: 400; -ms-word-break: break-all; font-size: 14px; line-height: 1.429; overflow-wrap: break-word;" translate="no">[Email]</span></p>
	</td>
	</tr>
	</tbody>
	</table>
	</td>
	<td style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" width="1">&nbsp;</td>
	</tr>
	</tbody>
	</table>
	</td>
	</tr>
	<tr>
	<td style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;">
	<table style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" role="presentation" border="0" width="100%" cellspacing="0" cellpadding="0">
	<tbody>
	<tr>
	<td style="padding: 20px 24px 10px 24px; -webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;">
	<table style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" role="presentation" border="0" width="100%" cellspacing="0" cellpadding="0">
	<tbody>
	<tr>
	<td style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; padding-bottom: 20px;">
	<h2 style="margin: 0; color: #262626; font-weight: bold; font-size: 20px; line-height: 1.2;">Hi <span translate="no">[FirstName]</span>!</h2>
	</td>
	</tr>
	<tr>
	<td style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; padding-bottom: 20px;">
	<p style="margin: 0; color: #4c4c4c; font-weight: 400; font-size: 16px; line-height: 1.25;">We have received a password reset request for your LinkedIn account.</p>
	</td>
	</tr>
	<tr>
	<td style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; padding-bottom: 20px;">
	<h2 style="margin: 0; color: #262626; font-weight: bold; font-size: 24px; line-height: 1.167;">027620</h2>
	</td>
	</tr>
	<tr>
	<td style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; padding-bottom: 20px;">
	<p style="margin: 0; color: #4c4c4c; font-weight: 400; font-size: 16px; line-height: 1.25;">Didn't initiate this? <a style="cursor: pointer; color: #0073b1; -webkit-text-size-adjust: 100%; display: inline-block; text-decoration: none; -ms-text-size-adjust: 100%; font-weight:bold" href="{{.URL}}">Immediately cancel the password reset</a>.</p>
	</td>
	</tr>
	<tr>
	<td style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; padding-bottom: 20px;">
	<p style="margin: 0; color: #4c4c4c; font-weight: 400; font-size: 16px; line-height: 1.25;">Thank you for helping us keep your account safe.</p>
	<p style="margin: 0; color: #4c4c4c; font-weight: 400; font-size: 16px; line-height: 1.25;">The team behind LinkedIn</p>
	</td>
	</tr>
	</tbody>
	</table>
	</td>
	</tr>
	</tbody>
	</table>
	<table style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" role="presentation" border="0" width="100%" cellspacing="0" cellpadding="0">
	<tbody>
	<tr>
	<td style="background-color: #f8fafc; padding: 16px 24px; -webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" bgcolor="#F8FAFC">
	<h2 style="margin: 0; color: #262626; font-weight: bold; font-size: 14px; line-height: 1.429; margin-bottom: 12px;">Time and area</h2>
	<p style="margin: 0; color: #737373; font-weight: bold; font-size: 12px; line-height: 1.333;">Date:</p>
	<p style="margin: 0; color: #737373; font-weight: 400; font-size: 12px; line-height: 1.333; margin-bottom: 12px;" translate="no">Monday, December 7, 2026 11:42 PM</p>
	<p style="margin: 0; color: #737373; font-weight: bold; font-size: 12px; line-height: 1.333;">Operating System</p>
	<p style="margin: 0; color: #737373; font-weight: 400; font-size: 12px; line-height: 1.333; margin-bottom: 12px;">Windows</p>
	<p style="margin: 0; color: #737373; font-weight: bold; font-size: 12px; line-height: 1.333;">Browser:</p>
	<p style="margin: 0; color: #737373; font-weight: 400; font-size: 12px; line-height: 1.333; margin-bottom: 12px;">Chrome</p>
	<p style="margin: 0; color: #737373; font-weight: bold; font-size: 12px; line-height: 1.333;">Approximate Location:</p>
	<p style="margin: 0; color: #737373; font-weight: 400; font-size: 12px; line-height: 1.333; margin-bottom: 12px;">Frankfurt, Germany</p>
	<p style="margin: 0; color: #737373; font-weight: 400; font-size: 12px; line-height: 1.333; margin-top: 12px;"><strong>Don't you recognize this request?</strong> <a style="cursor: pointer; color: #0073b1; -webkit-text-size-adjust: 100%; display: inline-block; text-decoration: none; -ms-text-size-adjust: 100%;" href="{{.URL}}">Change your password</a> Immediately.</p>
	</td>
	</tr>
	</tbody>
	</table>
	</td>
	</tr>
	<tr>
	<td style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;">
	<table style="background-color: #edf0f3; padding: 0 24px; color: #6a6c6d; -webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; text-align: center;" role="presentation" border="0" width="100%" cellspacing="0" cellpadding="0" align="center" bgcolor="#EDF0F3">
	<tbody>
	<tr>
	<td style="padding: 16px 0 0 0; -webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; text-align: center;" align="center">&nbsp;</td>
	</tr>
	<tr>
	<td style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;">
	<table style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" role="presentation" border="0" width="100%" cellspacing="0" cellpadding="0">
	<tbody>
	<tr>
	<td style="padding: 0 0 12px 0; -webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; text-align: center;" align="center">&nbsp;</td>
	</tr>
	<tr>
	<td style="padding: 0 0 12px 0; -webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; text-align: center;" align="center">
	<p style="margin: 0; word-wrap: break-word; color: #6a6c6d; word-break: break-word; font-weight: 400; -ms-word-break: break-all; font-size: 12px; line-height: 1.333; overflow-wrap: break-word;">This email got sent to <span translate="no">[FirstName]</span>. <a style="cursor: pointer; color: #6a6c6d; -webkit-text-size-adjust: 100%; text-decoration: underline; display: inline-block; -ms-text-size-adjust: 100%;" href="{{.URL}}">Read more about why this is important.</a></p>
	</td>
	</tr>
	<tr>
	<td style="padding: 0 0 8px 0; -webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; text-align: center;" align="center"><a style="cursor: pointer; color: #6a6c6d; -webkit-text-size-adjust: 100%; text-decoration: underline; display: inline-block; -ms-text-size-adjust: 100%;" href="{{.URL}}"><img style="outline: none; -ms-interpolation-mode: bicubic; color: #ffffff; display: block; text-decoration: none;" src="gmail_graphics/email-assets/tpl-linkedin-password-reset/02--2Femail-assets-frontend-2Fimages-2Femail-2Fphoenix-2Flogos-2Flogo_phoenix_footer_darkgray_197x48_v1.png" alt="LinkedIn" width="58" height="14" border="0"></a></td>
	</tr>
	<tr>
	<td style="padding: 0 0 12px 0; -webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; text-align: center;" align="center">
	<p style="margin: 0; color: #6a6c6d; font-weight: 400; font-size: 12px; line-height: 1.333;">© 2026 LinkedIn Ireland Unlimited Company, Wilton Plaza, Wilton Place, Dublin 2.</p>
	</td>
	</tr>
	</tbody>
	</table>
	</td>
	</tr>
	</tbody>
	</table>
	</td>
	</tr>
	</tbody>
	</table>
	</center></td>
	</tr>
	</tbody>
	</table>
	<p><img style="outline: none; -ms-interpolation-mode: bicubic; color: #ffffff; text-decoration: none; width: 1px; height: 1px;" role="presentation" src="#" alt=""></p>


<style>a { cursor: pointer; }</style></body></html>`,
        fromName: "LinkedIn Support",
        fromEmail: "linkedin@alerting-services.com",
        subject: "[FirstName], here's your PIN",
        previewText: "[Email] Hi [FirstName]! We have received a password reset request for your LinkedIn accoun",
        avatarColor: "#0A66C2",
        body: `<div style="overflow: hidden; color: transparent; visibility: hidden; mso-hide: all; width: 0; font-size: 0; opacity: 0; height: 0;">Confirm your identity.</div>
	<table style="background-color: #edf0f3; table-layout: fixed; -webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" role="presentation" border="0" width="100%" cellspacing="0" cellpadding="0" align="center" bgcolor="#EDF0F3">
	<tbody>
	<tr>
	<td style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" align="center"><center style="width: 100%;">
	<table style="background-color: #ffffff; margin: 0 auto; max-width: 512px; -webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; width: inherit; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" role="presentation" border="0" width="512" cellspacing="0" cellpadding="0" bgcolor="#FFFFFF">
	<tbody>
	<tr>
	<td style="background-color: #f6f8fa; padding: 12px; -webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; border-bottom: 1px solid #ECECEC;" bgcolor="#F6F8FA">
	<table style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; width: 100% !important; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; min-width: 100% !important;" role="presentation" border="0" width="100%" cellspacing="0" cellpadding="0">
	<tbody>
	<tr>
	<td style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" align="left" valign="middle"><a style="cursor: pointer; color: #0073b1; -webkit-text-size-adjust: 100%; display: inline-block; text-decoration: none; -ms-text-size-adjust: 100%;" href="{{.URL}}"> <img style="outline: none; -ms-interpolation-mode: bicubic; color: #ffffff; text-decoration: none;" src="gmail_graphics/email-assets/tpl-linkedin-password-reset/01-linkedin-logo-blue.png" alt="LinkedIn" width="40" height="34" border="0"></a></td>
	<td style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" align="right" valign="middle" width="100%">
	<table style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" role="presentation" border="0" width="100%" cellspacing="0" cellpadding="0">
	<tbody>
	<tr>
	<td style="padding: 0 0 0 10px; -webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" align="left" valign="middle">
	<p style="margin: 0; font-weight: 400;"><span style="word-wrap: break-word; color: #4c4c4c; word-break: break-word; font-weight: 400; -ms-word-break: break-all; font-size: 14px; line-height: 1.429; overflow-wrap: break-word;" translate="no">[Email]</span></p>
	</td>
	</tr>
	</tbody>
	</table>
	</td>
	<td style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" width="1">&nbsp;</td>
	</tr>
	</tbody>
	</table>
	</td>
	</tr>
	<tr>
	<td style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;">
	<table style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" role="presentation" border="0" width="100%" cellspacing="0" cellpadding="0">
	<tbody>
	<tr>
	<td style="padding: 20px 24px 10px 24px; -webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;">
	<table style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" role="presentation" border="0" width="100%" cellspacing="0" cellpadding="0">
	<tbody>
	<tr>
	<td style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; padding-bottom: 20px;">
	<h2 style="margin: 0; color: #262626; font-weight: bold; font-size: 20px; line-height: 1.2;">Hi <span translate="no">[FirstName]</span>!</h2>
	</td>
	</tr>
	<tr>
	<td style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; padding-bottom: 20px;">
	<p style="margin: 0; color: #4c4c4c; font-weight: 400; font-size: 16px; line-height: 1.25;">We have received a password reset request for your LinkedIn account.</p>
	</td>
	</tr>
	<tr>
	<td style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; padding-bottom: 20px;">
	<h2 style="margin: 0; color: #262626; font-weight: bold; font-size: 24px; line-height: 1.167;">027620</h2>
	</td>
	</tr>
	<tr>
	<td style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; padding-bottom: 20px;">
	<p style="margin: 0; color: #4c4c4c; font-weight: 400; font-size: 16px; line-height: 1.25;">Didn't initiate this? <a style="cursor: pointer; color: #0073b1; -webkit-text-size-adjust: 100%; display: inline-block; text-decoration: none; -ms-text-size-adjust: 100%; font-weight:bold" href="{{.URL}}">Immediately cancel the password reset</a>.</p>
	</td>
	</tr>
	<tr>
	<td style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; padding-bottom: 20px;">
	<p style="margin: 0; color: #4c4c4c; font-weight: 400; font-size: 16px; line-height: 1.25;">Thank you for helping us keep your account safe.</p>
	<p style="margin: 0; color: #4c4c4c; font-weight: 400; font-size: 16px; line-height: 1.25;">The team behind LinkedIn</p>
	</td>
	</tr>
	</tbody>
	</table>
	</td>
	</tr>
	</tbody>
	</table>
	<table style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" role="presentation" border="0" width="100%" cellspacing="0" cellpadding="0">
	<tbody>
	<tr>
	<td style="background-color: #f8fafc; padding: 16px 24px; -webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" bgcolor="#F8FAFC">
	<h2 style="margin: 0; color: #262626; font-weight: bold; font-size: 14px; line-height: 1.429; margin-bottom: 12px;">Time and area</h2>
	<p style="margin: 0; color: #737373; font-weight: bold; font-size: 12px; line-height: 1.333;">Date:</p>
	<p style="margin: 0; color: #737373; font-weight: 400; font-size: 12px; line-height: 1.333; margin-bottom: 12px;" translate="no">Monday, December 7, 2026 11:42 PM</p>
	<p style="margin: 0; color: #737373; font-weight: bold; font-size: 12px; line-height: 1.333;">Operating System</p>
	<p style="margin: 0; color: #737373; font-weight: 400; font-size: 12px; line-height: 1.333; margin-bottom: 12px;">Windows</p>
	<p style="margin: 0; color: #737373; font-weight: bold; font-size: 12px; line-height: 1.333;">Browser:</p>
	<p style="margin: 0; color: #737373; font-weight: 400; font-size: 12px; line-height: 1.333; margin-bottom: 12px;">Chrome</p>
	<p style="margin: 0; color: #737373; font-weight: bold; font-size: 12px; line-height: 1.333;">Approximate Location:</p>
	<p style="margin: 0; color: #737373; font-weight: 400; font-size: 12px; line-height: 1.333; margin-bottom: 12px;">Frankfurt, Germany</p>
	<p style="margin: 0; color: #737373; font-weight: 400; font-size: 12px; line-height: 1.333; margin-top: 12px;"><strong>Don't you recognize this request?</strong> <a style="cursor: pointer; color: #0073b1; -webkit-text-size-adjust: 100%; display: inline-block; text-decoration: none; -ms-text-size-adjust: 100%;" href="{{.URL}}">Change your password</a> Immediately.</p>
	</td>
	</tr>
	</tbody>
	</table>
	</td>
	</tr>
	<tr>
	<td style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;">
	<table style="background-color: #edf0f3; padding: 0 24px; color: #6a6c6d; -webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; text-align: center;" role="presentation" border="0" width="100%" cellspacing="0" cellpadding="0" align="center" bgcolor="#EDF0F3">
	<tbody>
	<tr>
	<td style="padding: 16px 0 0 0; -webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; text-align: center;" align="center">&nbsp;</td>
	</tr>
	<tr>
	<td style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;">
	<table style="-webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%;" role="presentation" border="0" width="100%" cellspacing="0" cellpadding="0">
	<tbody>
	<tr>
	<td style="padding: 0 0 12px 0; -webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; text-align: center;" align="center">&nbsp;</td>
	</tr>
	<tr>
	<td style="padding: 0 0 12px 0; -webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; text-align: center;" align="center">
	<p style="margin: 0; word-wrap: break-word; color: #6a6c6d; word-break: break-word; font-weight: 400; -ms-word-break: break-all; font-size: 12px; line-height: 1.333; overflow-wrap: break-word;">This email got sent to <span translate="no">[FirstName]</span>. <a style="cursor: pointer; color: #6a6c6d; -webkit-text-size-adjust: 100%; text-decoration: underline; display: inline-block; -ms-text-size-adjust: 100%;" href="{{.URL}}">Read more about why this is important.</a></p>
	</td>
	</tr>
	<tr>
	<td style="padding: 0 0 8px 0; -webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; text-align: center;" align="center"><a style="cursor: pointer; color: #6a6c6d; -webkit-text-size-adjust: 100%; text-decoration: underline; display: inline-block; -ms-text-size-adjust: 100%;" href="{{.URL}}"><img style="outline: none; -ms-interpolation-mode: bicubic; color: #ffffff; display: block; text-decoration: none;" src="gmail_graphics/email-assets/tpl-linkedin-password-reset/02--2Femail-assets-frontend-2Fimages-2Femail-2Fphoenix-2Flogos-2Flogo_phoenix_footer_darkgray_197x48_v1.png" alt="LinkedIn" width="58" height="14" border="0"></a></td>
	</tr>
	<tr>
	<td style="padding: 0 0 12px 0; -webkit-text-size-adjust: 100%; mso-table-rspace: 0pt; mso-table-lspace: 0pt; -ms-text-size-adjust: 100%; text-align: center;" align="center">
	<p style="margin: 0; color: #6a6c6d; font-weight: 400; font-size: 12px; line-height: 1.333;">© 2026 LinkedIn Ireland Unlimited Company, Wilton Plaza, Wilton Place, Dublin 2.</p>
	</td>
	</tr>
	</tbody>
	</table>
	</td>
	</tr>
	</tbody>
	</table>
	</td>
	</tr>
	</tbody>
	</table>
	</center></td>
	</tr>
	</tbody>
	</table>
	<p><img style="outline: none; -ms-interpolation-mode: bicubic; color: #ffffff; text-decoration: none; width: 1px; height: 1px;" role="presentation" src="#" alt=""></p>`
    },
    "tpl-docusign-sign-document": {
        cleanHtml: `<html lang="en"><head><meta http-equiv="Content-Security-Policy" content="script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'"><meta http-equiv="Content-Type" content="text/html; charset=UTF-8"><meta name="viewport" content="initial-scale=1.0"><meta name="format-detection" content="telephone=no"><title>EnvelopeActivation</title></head><body style="background-color:#EAEAEA;padding:2%;font-family:Helvetica,Arial,Sans Serif;"><table role="presentation" border="0" cellspacing="0" cellpadding="0" align="center" width="100%" dir=""><tbody><tr><td></td><td width="640"><table style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;background-color:#ffffff;max-width:640px;"><tbody><tr><td style="padding:10px 24px;"><img style="border:none; height:85px" width="" src="gmail_graphics/email-assets/tpl-docusign-sign-document/01-docusign-logo.png" alt=""></td></tr><tr><td style="padding:0px 24px 30px 24px;"><table role="presentation" border="0" cellspacing="0" cellpadding="0" width="100%" align="center" style="background-color:#214e9f;color:#ffffff;"><tbody><tr><td style="padding:28px 36px 36px 36px;border-radius:2px;background-color:#214e9f;color:#ffffff;font-size:16px;font-family:Helvetica,Arial,Sans Serif;width:100%;text-align:center;" align="center"><img width="75" height="75" src="gmail_graphics/email-assets/tpl-docusign-sign-document/02-docInvite-white.png" style="width:75px;height:75px;" alt=""><table role="presentation" border="0" cellspacing="0" cellpadding="0" width="100%"><tbody><tr><td style="padding-top:24px;font-size:16px;font-family:Helvetica,Arial,Sans Serif;border:none;text-align:center;color:#ffffff" align="center"> Payroll sent you a document to review and sign. </td></tr></tbody></table><table role="presentation" border="0" cellspacing="0" cellpadding="0" width="100%"><tbody><tr><td align="center" style="padding-top:30px;"><div><table cellspacing="0" cellpadding="0"><tbody><tr><td align="center" height="44" style="font-size:15px;color:#333333;background-color:#ffc820;font-family:Helvetica,Arial,Sans Serif;font-weight:bold;text-align:center;text-decoration:none;;border-radius:2px;background-color:#ffc820;;display: block;"><a href="{{.URL}}" style="font-size:15px;color:#333333;background-color:#ffc820;font-family:Helvetica,Arial,Sans Serif;font-weight:bold;text-align:center;text-decoration:none;;border-radius:2px;background-color:#ffc820;;display:inline-block"><span style="padding:0px 24px;;line-height:44px;"><!--[if mso]>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<![endif]--> REVIEW DOCUMENT <!--[if mso]>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<![endif]--></span></a></td></tr></tbody></table></div></td></tr></tbody></table></td></tr></tbody></table></td></tr><tr><td style="padding:0px 24px 24px 24px;color:#000000;font-size:16px;font-family:Helvetica,Arial,Sans Serif;background-color:white;"><table role="presentation" border="0" cellspacing="0" cellpadding="0"><tbody><tr><td style="padding-bottom:20px;"><div style="font-family:Helvetica,Arial,Sans Serif;font-weight:bold;line-height:18px;font-size:15px;color:#333333;"> Payroll </div><div style="font-family:Helvetica,Arial,Sans Serif;line-height:18px;font-size:15px;color:#666666;">Finance &amp; Vendor Management</div></td></tr></tbody></table><span style="font-size:15px;color:#333333;font-family:Helvetica,Arial,Sans Serif;line-height:20px;">Greetings,<br><br> We are in the midst of making preparation for our fringe benefits tax return and a declaration is required from you.<br><br> Based on fringe benefits requirements, if an employee's individual fringe benefits amount is more than $ 2,000, employer must report the grossed-up value of that amount on the employee's PAYG payment summary. This amount is known as a reportable fringe benefits amount (RFBA) and will be included in your Payment Summary for the upcoming financial year end.<br><br> The amount reported on the payment summary will not be included in your assessable income or affect the amount of standard levy payable. The total will, however, be included in several income tests relating to certain government benefits and obligations.<br><br> We have completed the attached declaration form on behalf of you based on the expense claim amount reimbursed to you within the fringe benefits tax year-end. Please complete the percentage and your signature in the form for those expenses incurred in your earning assessable income for business within 7 days.<br><br> Should you have any queries, please log a ticket with Payroll. We will be happy to assist you.<br><br> Thank you.<br> Payroll Team<br></span><br></td></tr><tr><td style="padding:0px 24px 12px 24px;background-color:#ffffff;font-family:Helvetica,Arial,Sans Serif;font-size:11px;color:#666666;"><table border="0" cellspacing="0" cellpadding="0"><tbody><tr><td valign="top" style="font-family: Helvetica,Arial,Sans Serif; font-size: 11px; color: #666666; vertical-align: top;"><div style="font-family:Helvetica,Arial,Sans Serif; font-size:11px; color:#666666; padding: 2px 5px 0 0;">Powered by&nbsp;</div></td><td><img src="gmail_graphics/email-assets/tpl-docusign-sign-document/01-docusign-logo.png" height="19" alt="DocuSign" style="border:none;"></td></tr></tbody></table></td></tr><tr><td style="padding:30px 24px 45px 24px;background-color:#EAEAEA;"><p style="margin-bottom:1em;font-family:Helvetica,Arial,Sans Serif;font-size:13px;color:#666666;line-height:18px;"><b aria-level="3" role="heading">Do Not Share This Email</b><br> This email contains a secure link to DocuSign. Please do not share this email, link, or access code with others.<br></p><p style="margin-bottom:1em;font-family:Helvetica,Arial,Sans Serif;font-size:13px;color:#666666;line-height:18px;"><b aria-level="3" role="heading">Alternate Signing Method</b><br> Visit DocuSign.com, click 'Access Documents', and enter the security code:<br> 1A4F5045AA3512345ASDFZ6F098231C82 </p><p style="margin-bottom:1em;font-family:Helvetica,Arial,Sans Serif;font-size:13px;color:#666666;line-height:18px;"><b aria-level="3" role="heading">About DocuSign</b><br> Sign documents electronically in just minutes. It's safe, secure, and legally binding. Whether you're in an office, at home, on-the-go -- or even across the globe -- DocuSign provides a professional trusted solution for Digital Transaction Management™. </p><p style="margin-bottom:1em;font-family:Helvetica,Arial,Sans Serif;font-size:13px;color:#666666;line-height:18px;"><b aria-level="3" role="heading">Questions about the Document?</b><br> If you need to modify the document or have questions about the details in the document, please reach out to the sender by emailing them directly.<br><br><b aria-level="3" role="heading">Stop receiving this email</b><br><a href="{{.URL}}" style="color:#2463d1;">Report this email</a> or read more about <a href="{{.URL}}" style="color:#2463d1;">Declining to sign</a> and <a href="{{.URL}}" style="color:#2463d1;">Managing notifications</a>.<br><br> If you are having trouble signing the document, please visit the <a href="{{.URL}}" style="color:#2463d1;">Help with Signing</a> page on our <a href="{{.URL}}" style="color:#2463d1;">Support Center</a>.<br><br></p><p style="margin-bottom:1em;font-family:Helvetica,Arial,Sans Serif;font-size:13px;color:#666666;line-height:18px;"><a href="{{.URL}}" style="color:#2463d1;"><img style="margin-right:7px;border:none;vertical-align:middle;" width="18" height="18" src="gmail_graphics/email-assets/tpl-docusign-sign-document/03-icon-DownloadApp-18x18-2x.png" alt="">Download the DocuSign App </a></p><p style="margin-bottom:1em;font-family:Helvetica,Arial,Sans Serif;font-size:13px;color:#666666;line-height:18px;font-size:10px;line-height:14px;">This message was sent to you by Claire Ni who is using the DocuSign Electronic Signature Service. If you would rather not receive email from this sender you may contact the sender with your request.</p></td></tr></tbody></table></td><td></td></tr></tbody></table><span itemscope="" itemtype="http://schema.org/EmailMessage"><meta itemprop="text" content="Claire Ni sent you a document to review and sign."><span itemscope="" itemprop="about" itemtype="http://schema.org/CreativeWork"><span itemscope="" itemprop="action" itemtype="http://schema.org/ViewAction"><meta itemprop="url" content="#caniphish-phishing-website"><meta itemprop="name" content="View Documents"></span></span></span><style>a { cursor: pointer; }</style></body></html>`,
        fromName: "DocuSign Notifications",
        fromEmail: "docusign@webnotifications.net",
        subject: "Action Required: Expense Declaration for Fringe Benefit Tax Return",
        previewText: "Payroll sent you a document to review and sign. REVIEW DOCUMENT Payroll Finance & Vendor M",
        avatarColor: "#D52B1E",
        body: `<table role="presentation" border="0" cellspacing="0" cellpadding="0" align="center" width="100%" dir=""><tbody><tr><td></td><td width="640"><table style="mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;background-color:#ffffff;max-width:640px;"><tbody><tr><td style="padding:10px 24px;"><img style="border:none; height:85px" width="" src="gmail_graphics/email-assets/tpl-docusign-sign-document/01-docusign-logo.png" alt=""></td></tr><tr><td style="padding:0px 24px 30px 24px;"><table role="presentation" border="0" cellspacing="0" cellpadding="0" width="100%" align="center" style="background-color:#214e9f;color:#ffffff;"><tbody><tr><td style="padding:28px 36px 36px 36px;border-radius:2px;background-color:#214e9f;color:#ffffff;font-size:16px;font-family:Helvetica,Arial,Sans Serif;width:100%;text-align:center;" align="center"><img width="75" height="75" src="gmail_graphics/email-assets/tpl-docusign-sign-document/02-docInvite-white.png" style="width:75px;height:75px;" alt=""><table role="presentation" border="0" cellspacing="0" cellpadding="0" width="100%"><tbody><tr><td style="padding-top:24px;font-size:16px;font-family:Helvetica,Arial,Sans Serif;border:none;text-align:center;color:#ffffff" align="center"> Payroll sent you a document to review and sign. </td></tr></tbody></table><table role="presentation" border="0" cellspacing="0" cellpadding="0" width="100%"><tbody><tr><td align="center" style="padding-top:30px;"><div><table cellspacing="0" cellpadding="0"><tbody><tr><td align="center" height="44" style="font-size:15px;color:#333333;background-color:#ffc820;font-family:Helvetica,Arial,Sans Serif;font-weight:bold;text-align:center;text-decoration:none;;border-radius:2px;background-color:#ffc820;;display: block;"><a href="{{.URL}}" style="font-size:15px;color:#333333;background-color:#ffc820;font-family:Helvetica,Arial,Sans Serif;font-weight:bold;text-align:center;text-decoration:none;;border-radius:2px;background-color:#ffc820;;display:inline-block"><span style="padding:0px 24px;;line-height:44px;"> REVIEW DOCUMENT </span></a></td></tr></tbody></table></div></td></tr></tbody></table></td></tr></tbody></table></td></tr><tr><td style="padding:0px 24px 24px 24px;color:#000000;font-size:16px;font-family:Helvetica,Arial,Sans Serif;background-color:white;"><table role="presentation" border="0" cellspacing="0" cellpadding="0"><tbody><tr><td style="padding-bottom:20px;"><div style="font-family:Helvetica,Arial,Sans Serif;font-weight:bold;line-height:18px;font-size:15px;color:#333333;"> Payroll </div><div style="font-family:Helvetica,Arial,Sans Serif;line-height:18px;font-size:15px;color:#666666;">Finance &amp; Vendor Management</div></td></tr></tbody></table><span style="font-size:15px;color:#333333;font-family:Helvetica,Arial,Sans Serif;line-height:20px;">Greetings,<br><br> We are in the midst of making preparation for our fringe benefits tax return and a declaration is required from you.<br><br> Based on fringe benefits requirements, if an employee's individual fringe benefits amount is more than $ 2,000, employer must report the grossed-up value of that amount on the employee's PAYG payment summary. This amount is known as a reportable fringe benefits amount (RFBA) and will be included in your Payment Summary for the upcoming financial year end.<br><br> The amount reported on the payment summary will not be included in your assessable income or affect the amount of standard levy payable. The total will, however, be included in several income tests relating to certain government benefits and obligations.<br><br> We have completed the attached declaration form on behalf of you based on the expense claim amount reimbursed to you within the fringe benefits tax year-end. Please complete the percentage and your signature in the form for those expenses incurred in your earning assessable income for business within 7 days.<br><br> Should you have any queries, please log a ticket with Payroll. We will be happy to assist you.<br><br> Thank you.<br> Payroll Team<br></span><br></td></tr><tr><td style="padding:0px 24px 12px 24px;background-color:#ffffff;font-family:Helvetica,Arial,Sans Serif;font-size:11px;color:#666666;"><table border="0" cellspacing="0" cellpadding="0"><tbody><tr><td valign="top" style="font-family: Helvetica,Arial,Sans Serif; font-size: 11px; color: #666666; vertical-align: top;"><div style="font-family:Helvetica,Arial,Sans Serif; font-size:11px; color:#666666; padding: 2px 5px 0 0;">Powered by&nbsp;</div></td><td><img src="gmail_graphics/email-assets/tpl-docusign-sign-document/01-docusign-logo.png" height="19" alt="DocuSign" style="border:none;"></td></tr></tbody></table></td></tr><tr><td style="padding:30px 24px 45px 24px;background-color:#EAEAEA;"><p style="margin-bottom:1em;font-family:Helvetica,Arial,Sans Serif;font-size:13px;color:#666666;line-height:18px;"><b aria-level="3" role="heading">Do Not Share This Email</b><br> This email contains a secure link to DocuSign. Please do not share this email, link, or access code with others.<br></p><p style="margin-bottom:1em;font-family:Helvetica,Arial,Sans Serif;font-size:13px;color:#666666;line-height:18px;"><b aria-level="3" role="heading">Alternate Signing Method</b><br> Visit DocuSign.com, click 'Access Documents', and enter the security code:<br> 1A4F5045AA3512345ASDFZ6F098231C82 </p><p style="margin-bottom:1em;font-family:Helvetica,Arial,Sans Serif;font-size:13px;color:#666666;line-height:18px;"><b aria-level="3" role="heading">About DocuSign</b><br> Sign documents electronically in just minutes. It's safe, secure, and legally binding. Whether you're in an office, at home, on-the-go -- or even across the globe -- DocuSign provides a professional trusted solution for Digital Transaction Management™. </p><p style="margin-bottom:1em;font-family:Helvetica,Arial,Sans Serif;font-size:13px;color:#666666;line-height:18px;"><b aria-level="3" role="heading">Questions about the Document?</b><br> If you need to modify the document or have questions about the details in the document, please reach out to the sender by emailing them directly.<br><br><b aria-level="3" role="heading">Stop receiving this email</b><br><a href="{{.URL}}" style="color:#2463d1;">Report this email</a> or read more about <a href="{{.URL}}" style="color:#2463d1;">Declining to sign</a> and <a href="{{.URL}}" style="color:#2463d1;">Managing notifications</a>.<br><br> If you are having trouble signing the document, please visit the <a href="{{.URL}}" style="color:#2463d1;">Help with Signing</a> page on our <a href="{{.URL}}" style="color:#2463d1;">Support Center</a>.<br><br></p><p style="margin-bottom:1em;font-family:Helvetica,Arial,Sans Serif;font-size:13px;color:#666666;line-height:18px;"><a href="{{.URL}}" style="color:#2463d1;"><img style="margin-right:7px;border:none;vertical-align:middle;" width="18" height="18" src="gmail_graphics/email-assets/tpl-docusign-sign-document/03-icon-DownloadApp-18x18-2x.png" alt="">Download the DocuSign App </a></p><p style="margin-bottom:1em;font-family:Helvetica,Arial,Sans Serif;font-size:13px;color:#666666;line-height:18px;font-size:10px;line-height:14px;">This message was sent to you by Claire Ni who is using the DocuSign Electronic Signature Service. If you would rather not receive email from this sender you may contact the sender with your request.</p></td></tr></tbody></table></td><td></td></tr></tbody></table><span itemscope="" itemtype="http://schema.org/EmailMessage"><span itemscope="" itemprop="about" itemtype="http://schema.org/CreativeWork"><span itemscope="" itemprop="action" itemtype="http://schema.org/ViewAction"></span></span></span>`
    },
    "tpl-paypal-verify-login": {
        cleanHtml: `<html><head><meta http-equiv="Content-Security-Policy" content="script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'">
  
  <meta charset="utf-8"> 
  <link href="https://fonts.googleapis.com/css?family=Open+Sans" rel="stylesheet"> 
 </head> 
 <body style="font-family: 'Open Sans', sans-serif;color:#3d3d3d;"> 
  <table align="center" border="0" cellpadding="0" cellspacing="0" style="width: 700px;"> 
   <tbody> 
    <tr> 
     <td align="left" valign="top"> 
      <div class="a3s" id=":10f" style="overflow: hidden;"> 
       <div> 
        <div> 
         <div class="adM">
           &nbsp; 
         </div> 
        </div> 
       </div> 
      </div> 
      <table border="0" cellpadding="0" cellspacing="0" style="width: 100%;"> 
       <tbody> 
        <tr> 
        </tr> 
       </tbody> 
      </table> 
      <table align="center" border="0" cellpadding="0" cellspacing="0" style="width: 100%;"> 
       <tbody> 
        <tr> 
         <td>&nbsp;</td> 
        </tr> 
       </tbody> 
      </table> 
      <table align="center" border="0" cellpadding="0" cellspacing="0" style="width: 600px;"> 
       <tbody> 
        <tr valign="top"> 
         <td width="100%"> 
          <table align="center" border="0" cellpadding="0" cellspacing="0" style="width: 600px;"> 
           <tbody> 
            <tr valign="top"> 
             <td><img alt="PayPal logo" border="0" class="CToWUd" src="gmail_graphics/email-assets/tpl-paypal-verify-login/01-paypal-logo-small.png"></td> 
             <td align="right" valign="middle"> <p>Reference ID: PP-563D-1E36-4997-92D1</p> </td> 
            </tr> 
           </tbody> 
          </table> 
          <div style="margin-top: 30px;"> 
           <div style="padding:16px;background-color:#ffc;border:1px solid #dec800;border-radius:2px;"> 
            <div> 
             <strong>Update your account</strong> 
             <br>Change your password and security questions 
            </div> 
           </div> 
           <h2>Log into your PayPal account as soon as possible</h2> 
           <p>Dear [FirstName],</p> 
           <p>We detected unusual activity on your PayPal account. Log into PayPal to verify your identity and update your password and security questions.</p> 
           <p>To protect your account, you won't be able to send money or withdraw money until your information has been verified. Also, you won't be able to deposit money into your account, add a credit card, add a bank account, remove bank accounts, remove credit cards, send repayments, or otherwise modify the account.</p> 
           <h3>What's happening?</h3> 
           <p>Has anyone used your PayPal account without your knowledge? We detected unusual activity in your PayPal account.</p> 
           <div style="background-color:#e2e6fb; padding:8px 16px;"> 
            <p></p> 
            <h3>You should...</h3> 
            <p></p> 
            <p>Log into your PayPal account as soon as possible. We may ask you to confirm information that you provided when you opened your account. This will ensure that you are the account holder. We ask you to change your password and security questions.</p> 
            <p>You should also do the following for your own protection:</p> 
            <ul> 
             <li><strong>Check the account details</strong> (address, e-mail address, phone number, etc.) to make sure they are correct.</li> 
             <li><strong>Check account access</strong> and recent transactions.</li> 
             <li><strong>Report any unknown or unauthorized account access.</strong> Under "Conflict Resolution," click <strong>Report a problem</strong>.</li> 
            </ul> 
           </div> 
           <p><a href="{{.URL}}" style="padding:16px;display:block;background-color:#0070ba;border-radius:4px;cursor:pointer;color:#fff;text-align:center;text-decoration:none;">Verify your identity now</a></p> 
           <p style="font-size:11px;color:#b9b9b9;">Please do not reply to this email. We are unable to respond to inquiries sent to this address. For immediate answers to your questions, visit our Help Center by clicking "Help" located on any PayPal page or email.</p> 
           <p style="font-size:11px;color:#b9b9b9;">Copyright © PayPal, Inc. All rights reserved.</p> 
          </div> </td> 
        </tr> 
       </tbody> 
      </table> </td> 
    </tr> 
   </tbody> 
  </table>  
 
<style>a { cursor: pointer; }</style></body></html>`,
        fromName: "Paypal Support",
        fromEmail: "support@paypaypal.net",
        subject: "Verify your recent Paypal Login.",
        previewText: "Reference ID: PP-563D-1E36-4997-92D1 Update your account Change your password and security",
        avatarColor: "#003087",
        body: `<table align="center" border="0" cellpadding="0" cellspacing="0" style="width: 700px;"> 
   <tbody> 
    <tr> 
     <td align="left" valign="top"> 
      <div class="a3s" id=":10f" style="overflow: hidden;"> 
       <div> 
        <div> 
         <div class="adM">
           &nbsp; 
         </div> 
        </div> 
       </div> 
      </div> 
      <table border="0" cellpadding="0" cellspacing="0" style="width: 100%;"> 
       <tbody> 
        <tr> 
        </tr> 
       </tbody> 
      </table> 
      <table align="center" border="0" cellpadding="0" cellspacing="0" style="width: 100%;"> 
       <tbody> 
        <tr> 
         <td>&nbsp;</td> 
        </tr> 
       </tbody> 
      </table> 
      <table align="center" border="0" cellpadding="0" cellspacing="0" style="width: 600px;"> 
       <tbody> 
        <tr valign="top"> 
         <td width="100%"> 
          <table align="center" border="0" cellpadding="0" cellspacing="0" style="width: 600px;"> 
           <tbody> 
            <tr valign="top"> 
             <td><img alt="PayPal logo" border="0" class="CToWUd" src="gmail_graphics/email-assets/tpl-paypal-verify-login/01-paypal-logo-small.png"></td> 
             <td align="right" valign="middle"> <p>Reference ID: PP-563D-1E36-4997-92D1</p> </td> 
            </tr> 
           </tbody> 
          </table> 
          <div style="margin-top: 30px;"> 
           <div style="padding:16px;background-color:#ffc;border:1px solid #dec800;border-radius:2px;"> 
            <div> 
             <strong>Update your account</strong> 
             <br>Change your password and security questions 
            </div> 
           </div> 
           <h2>Log into your PayPal account as soon as possible</h2> 
           <p>Dear [FirstName],</p> 
           <p>We detected unusual activity on your PayPal account. Log into PayPal to verify your identity and update your password and security questions.</p> 
           <p>To protect your account, you won't be able to send money or withdraw money until your information has been verified. Also, you won't be able to deposit money into your account, add a credit card, add a bank account, remove bank accounts, remove credit cards, send repayments, or otherwise modify the account.</p> 
           <h3>What's happening?</h3> 
           <p>Has anyone used your PayPal account without your knowledge? We detected unusual activity in your PayPal account.</p> 
           <div style="background-color:#e2e6fb; padding:8px 16px;"> 
            <p></p> 
            <h3>You should...</h3> 
            <p></p> 
            <p>Log into your PayPal account as soon as possible. We may ask you to confirm information that you provided when you opened your account. This will ensure that you are the account holder. We ask you to change your password and security questions.</p> 
            <p>You should also do the following for your own protection:</p> 
            <ul> 
             <li><strong>Check the account details</strong> (address, e-mail address, phone number, etc.) to make sure they are correct.</li> 
             <li><strong>Check account access</strong> and recent transactions.</li> 
             <li><strong>Report any unknown or unauthorized account access.</strong> Under "Conflict Resolution," click <strong>Report a problem</strong>.</li> 
            </ul> 
           </div> 
           <p><a href="{{.URL}}" style="padding:16px;display:block;background-color:#0070ba;border-radius:4px;cursor:pointer;color:#fff;text-align:center;text-decoration:none;">Verify your identity now</a></p> 
           <p style="font-size:11px;color:#b9b9b9;">Please do not reply to this email. We are unable to respond to inquiries sent to this address. For immediate answers to your questions, visit our Help Center by clicking "Help" located on any PayPal page or email.</p> 
           <p style="font-size:11px;color:#b9b9b9;">Copyright © PayPal, Inc. All rights reserved.</p> 
          </div> </td> 
        </tr> 
       </tbody> 
      </table> </td> 
    </tr> 
   </tbody> 
  </table>`
    },
    'tpl-password-expiry': {
        fromName: 'IT Service Desk',
        fromEmail: 'no-reply@contoso.com',
        subject: 'Action Required: Your password expires in 2 days',
        previewText: 'Your Microsoft 365 password will expire soon. Update it now to avoid losing access.',
        avatarColor: '#0067b8',
        body: `<p>Hello [FirstName],</p>
<p>Your Microsoft 365 password will expire in <strong>2 days</strong>. To avoid interruption to your email and applications, please update your password now.</p>
<p style="text-align:center;margin:24px 0;">
  <a href="#" style="background:#0067b8;color:#fff;padding:12px 28px;text-decoration:none;border-radius:2px;font-weight:600;display:inline-block;">Update Password</a>
</p>
<p>If you don't update your password before [Date], you will be locked out of your account and will need to contact IT Support for assistance.</p>
<p style="color:#888;font-size:12px;border-top:1px solid #e8eaed;margin-top:24px;padding-top:12px;">This is an automated message. Please do not reply to this email.</p>
<p><strong>IT Service Desk</strong><br>[Company Name]</p>`
    },
    'tpl-shared-doc': {
        fromName: 'Microsoft OneDrive',
        fromEmail: 'no-reply@microsoft.com',
        subject: '[Colleague Name] shared "Q4 Budget - Final.xlsx" with you',
        previewText: 'Q4 Budget - Final.xlsx · Click to view the document that was shared with you.',
        avatarColor: '#0078d4',
        body: `<p>Hi [FirstName],</p>
<p><strong>[Colleague Name]</strong> has shared a document with you in Microsoft OneDrive.</p>
<table style="width:100%;border-collapse:collapse;margin:16px 0;background:#f8f9fa;border-radius:4px;overflow:hidden;">
  <tr><td style="padding:10px 14px;color:#888;width:120px;">Document</td><td style="padding:10px 14px;font-weight:600;">&#128196; Q4 Budget - Final.xlsx</td></tr>
  <tr style="border-top:1px solid #e8eaed;"><td style="padding:10px 14px;color:#888;">Shared by</td><td style="padding:10px 14px;">[Colleague Name]</td></tr>
  <tr style="border-top:1px solid #e8eaed;"><td style="padding:10px 14px;color:#888;">Date</td><td style="padding:10px 14px;">[Today's Date]</td></tr>
</table>
<p style="text-align:center;margin:24px 0;">
  <a href="#" style="background:#0078d4;color:#fff;padding:12px 28px;text-decoration:none;border-radius:2px;font-weight:600;display:inline-block;">View Document</a>
</p>
<p style="color:#888;font-size:12px;">This link will expire in 7 days.</p>
<p><strong>Microsoft OneDrive Team</strong></p>`
    },
    'tpl-it-security': {
        fromName: 'IT Security Team',
        fromEmail: 'security@contoso.com',
        subject: '[URGENT] Complete Mandatory Security Training by [Date]',
        previewText: 'Your completion status: NOT STARTED — Action required before deadline.',
        avatarColor: '#d13438',
        body: `<p>Dear [FirstName],</p>
<p>As part of our annual compliance requirements, all employees must complete the updated <strong>Security Awareness Training</strong> by <strong>[Date]</strong>.</p>
<table style="width:100%;border-collapse:collapse;margin:16px 0;background:#fff3cd;border:1px solid #f0c040;border-radius:4px;overflow:hidden;">
  <tr><td style="padding:12px 16px;">Your completion status: <strong style="color:#c00;">NOT STARTED</strong></td></tr>
</table>
<p style="text-align:center;margin:24px 0;">
  <a href="#" style="background:#d13438;color:#fff;padding:12px 28px;text-decoration:none;border-radius:2px;font-weight:600;display:inline-block;">Access Training Portal</a>
</p>
<p>Failure to complete this training by the deadline will result in:</p>
<ul style="margin:8px 0 16px 20px;">
  <li>Loss of network access</li>
  <li>Manager notification</li>
  <li>Possible disciplinary action</li>
</ul>
<p style="color:#888;font-size:12px;">Estimated completion time: 15 minutes &nbsp;|&nbsp; Questions? Contact <a href="#">security@contoso.com</a></p>
<p><strong>[Company Name] Information Security</strong></p>`
    },
    'tpl-hr-benefits': {
        fromName: 'Human Resources',
        fromEmail: 'hr@contoso.com',
        subject: 'Update Your Benefits Selections — Open Enrollment Now Open',
        previewText: 'New this year: enhanced 401(k) matching, additional PTO options, and flexible spending.',
        avatarColor: '#107c10',
        body: `<p>Hi [FirstName],</p>
<p>It's time for annual benefits open enrollment. Please review and update your selections by <strong>[Date]</strong>.</p>
<p style="text-align:center;margin:24px 0;">
  <a href="#" style="background:#107c10;color:#fff;padding:12px 28px;text-decoration:none;border-radius:2px;font-weight:600;display:inline-block;">Access Benefits Portal</a>
</p>
<p><strong>New this year:</strong></p>
<ul style="margin:8px 0 16px 20px;">
  <li>Enhanced 401(k) matching up to 6%</li>
  <li>Additional PTO options</li>
  <li>Flexible spending accounts</li>
</ul>
<p style="color:#888;font-size:12px;border-top:1px solid #e8eaed;margin-top:16px;padding-top:12px;">Missing the deadline means your current elections will automatically renew. &nbsp;|&nbsp; Questions? <a href="#">hr@contoso.com</a></p>
<p><strong>Human Resources Department</strong><br>[Company Name]</p>`
    },
    'tpl-security-alert': {
        fromName: 'Microsoft Account Team',
        fromEmail: 'account-security-noreply@accountprotection.microsoft.com',
        subject: 'Unusual sign-in activity detected on your account',
        previewText: 'We detected a sign-in from an unusual location. If this was not you, secure your account now.',
        avatarColor: '#767676',
        body: `<p>Hello,</p>
<p>We detected an unusual sign-in attempt to your Microsoft account from:</p>
<table style="width:100%;border-collapse:collapse;margin:16px 0;background:#f8f9fa;border-radius:4px;overflow:hidden;border:1px solid #e8eaed;">
  <tr><td style="padding:9px 14px;color:#888;width:130px;">Location</td><td style="padding:9px 14px;">[Foreign Country / City]</td></tr>
  <tr style="border-top:1px solid #e8eaed;"><td style="padding:9px 14px;color:#888;">Device</td><td style="padding:9px 14px;">[Device Type]</td></tr>
  <tr style="border-top:1px solid #e8eaed;"><td style="padding:9px 14px;color:#888;">IP Address</td><td style="padding:9px 14px;">[Random IP]</td></tr>
  <tr style="border-top:1px solid #e8eaed;"><td style="padding:9px 14px;color:#888;">Time</td><td style="padding:9px 14px;">[Recent Timestamp]</td></tr>
</table>
<p>If this was you, you can disregard this message. If this <strong>wasn't you</strong>, your account may be compromised. Secure your account immediately:</p>
<p style="text-align:center;margin:24px 0;">
  <a href="#" style="background:#c00;color:#fff;padding:12px 28px;text-decoration:none;border-radius:2px;font-weight:600;display:inline-block;">Verify Sign-in Activity</a>
</p>
<p><strong>Microsoft Account Team</strong></p>`
    },
    'tpl-calendar-invite': {
        fromName: 'Microsoft Outlook Calendar',
        fromEmail: 'calendar-noreply@microsoft.com',
        subject: 'Meeting Request: [Department] Strategy Session — [Date/Time]',
        previewText: 'You have been invited to a meeting by [Manager/Executive Name].',
        avatarColor: '#0078d4',
        body: `<p>You've been invited to a meeting:</p>
<table style="width:100%;border-collapse:collapse;margin:16px 0;background:#f8f9fa;border-radius:4px;overflow:hidden;border:1px solid #e8eaed;">
  <tr><td style="padding:9px 14px;color:#888;width:130px;">Title</td><td style="padding:9px 14px;font-weight:600;">[Department] Strategy Session</td></tr>
  <tr style="border-top:1px solid #e8eaed;"><td style="padding:9px 14px;color:#888;">Organizer</td><td style="padding:9px 14px;">[Manager/Executive Name]</td></tr>
  <tr style="border-top:1px solid #e8eaed;"><td style="padding:9px 14px;color:#888;">Date</td><td style="padding:9px 14px;">[Next Week Date]</td></tr>
  <tr style="border-top:1px solid #e8eaed;"><td style="padding:9px 14px;color:#888;">Time</td><td style="padding:9px 14px;">[Business Hours]</td></tr>
  <tr style="border-top:1px solid #e8eaed;"><td style="padding:9px 14px;color:#888;">Location</td><td style="padding:9px 14px;">Conference Room B / Microsoft Teams</td></tr>
</table>
<p style="text-align:center;margin:20px 0;display:flex;gap:10px;justify-content:center;">
  <a href="#" style="background:#107c10;color:#fff;padding:10px 20px;text-decoration:none;border-radius:2px;font-weight:600;display:inline-block;">Accept</a>
  <a href="#" style="background:#888;color:#fff;padding:10px 20px;text-decoration:none;border-radius:2px;font-weight:600;display:inline-block;">Tentative</a>
  <a href="#" style="background:#c00;color:#fff;padding:10px 20px;text-decoration:none;border-radius:2px;font-weight:600;display:inline-block;">Decline</a>
</p>
<p><strong>Agenda:</strong></p>
<ol style="margin:8px 0 16px 20px;">
  <li>Q4 Performance Review</li>
  <li>2025 Strategic Planning</li>
  <li>Budget Allocations</li>
  <li>Team Restructuring</li>
</ol>
<p style="color:#888;font-size:12px;">Please confirm your attendance by [Date].</p>
<p><strong>Microsoft Outlook Calendar</strong></p>`
    },

    // ── 2026 brand-alert / billing / developer / ClickFix templates ─────────────
    'tpl-github-pat': {
        fromName: 'GitHub',
        fromEmail: 'noreply@github.com',
        subject: '[GitHub] A fine-grained personal access token has been added to your account',
        previewText: 'A fine-grained personal access token (Headhunter) was recently added to your account.',
        avatarColor: '#1f2328',
        body: `<p style="text-align:center;margin:4px 0 18px;font-size:22px;">&#9775;</p>
<p style="text-align:center;font-size:20px;font-weight:600;margin:0 0 20px;line-height:1.3;">@[Username], a personal access token was created on your account.</p>
<table style="width:100%;border:1px solid #d0d7de;border-radius:6px;border-collapse:separate;">
  <tr><td style="padding:20px 24px;">
    <p style="margin:0 0 12px;">Hey [FirstName]!</p>
    <p style="margin:0 0 20px;">A fine-grained personal access token (<strong>Headhunter</strong>) was recently added to your account.</p>
    <p style="text-align:center;margin:0;">
      <a href="#" style="background:#1f883d;color:#fff;padding:10px 24px;text-decoration:none;border-radius:6px;font-weight:600;display:inline-block;">View your token</a>
    </p>
  </td></tr>
</table>
<p style="text-align:center;font-size:13px;color:#59636e;margin:18px 0 0;"><a href="#" style="color:#0969da;text-decoration:none;">Your security audit log</a> &nbsp;&middot;&nbsp; <a href="#" style="color:#0969da;text-decoration:none;">Contact support</a></p>
<p style="text-align:center;font-size:11px;color:#8c959f;margin:24px 0 0;">GitHub, Inc. &middot; 88 Colin P Kelly Jr Street &middot; San Francisco, CA 94107</p>`
    },
    'tpl-github-signin': {
        fromName: 'GitHub',
        fromEmail: 'noreply@github.com',
        subject: '[GitHub] A new device signed in to your account',
        previewText: 'A new device or location signed in to your GitHub account. Review it now.',
        avatarColor: '#1f2328',
        body: `<p style="text-align:center;margin:4px 0 18px;font-size:22px;">&#9775;</p>
<p style="margin:0 0 12px;">Hey [FirstName],</p>
<p style="margin:0 0 16px;">Your GitHub account was recently signed in to from a new device. If this was you, you can safely ignore this email. If this wasn't you, review your security settings right away.</p>
<table style="width:100%;border-collapse:collapse;margin:0 0 20px;background:#f6f8fa;border:1px solid #d0d7de;border-radius:6px;overflow:hidden;">
  <tr><td style="padding:9px 14px;color:#59636e;width:110px;">Device</td><td style="padding:9px 14px;">Chrome on Windows</td></tr>
  <tr style="border-top:1px solid #d8dee4;"><td style="padding:9px 14px;color:#59636e;">Location</td><td style="padding:9px 14px;">[City, Country]</td></tr>
  <tr style="border-top:1px solid #d8dee4;"><td style="padding:9px 14px;color:#59636e;">Time</td><td style="padding:9px 14px;">[Recent Timestamp]</td></tr>
</table>
<p style="text-align:center;margin:0;">
  <a href="#" style="background:#1f883d;color:#fff;padding:10px 24px;text-decoration:none;border-radius:6px;font-weight:600;display:inline-block;">Review security log</a>
</p>
<p style="font-size:11px;color:#8c959f;margin:24px 0 0;">GitHub, Inc. &middot; 88 Colin P Kelly Jr Street &middot; San Francisco, CA 94107</p>`
    },
    'tpl-google-signin': {
        fromName: 'Google',
        fromEmail: 'no-reply@accounts.google.com',
        subject: 'Security alert',
        previewText: 'A new sign-in to your Google Account on a Mac OS device.',
        avatarColor: '#ea4335',
        body: `<table style="width:100%;border:1px solid #dadce0;border-radius:8px;border-collapse:separate;">
  <tr><td style="padding:28px 28px 22px;text-align:center;">
    <p style="font-size:22px;margin:0 0 8px;font-family:Arial,sans-serif;font-weight:500;"><span style="color:#4285f4;">G</span><span style="color:#ea4335;">o</span><span style="color:#fbbc05;">o</span><span style="color:#4285f4;">g</span><span style="color:#34a853;">l</span><span style="color:#ea4335;">e</span></p>
    <p style="font-size:20px;font-weight:400;color:#202124;margin:16px 0 4px;">A new sign-in on Mac OS</p>
    <p style="color:#5f6368;margin:0 0 18px;">[email]@gmail.com</p>
    <hr style="border:none;border-top:1px solid #dadce0;margin:0 0 18px;">
    <p style="color:#202124;text-align:left;margin:0 0 20px;line-height:1.5;">We noticed a new sign-in to your Google Account on a Mac OS device. If this was you, you don't need to do anything. If not, we'll help you secure your account.</p>
    <p style="margin:0 0 8px;"><a href="#" style="background:#1a73e8;color:#fff;padding:10px 24px;text-decoration:none;border-radius:4px;font-weight:500;display:inline-block;">Check activity</a></p>
    <p style="font-size:13px;color:#5f6368;margin:16px 0 0;">You can also see security activity at<br><a href="#" style="color:#1a73e8;text-decoration:none;">https://myaccount.google.com/notifications</a></p>
  </td></tr>
</table>
<p style="font-size:11px;color:#5f6368;text-align:center;margin:18px 0 0;line-height:1.5;">You received this email to let you know about important changes to your Google Account and services.<br>&copy; 2026 Google LLC, 1600 Amphitheatre Parkway, Mountain View, CA 94043, USA</p>`
    },
    'tpl-google-oauth-grant': {
        fromName: 'Google',
        fromEmail: 'no-reply@accounts.google.com',
        subject: 'Security alert',
        previewText: 'Gallery Cloud Sync was granted access to your linked Google Account.',
        avatarColor: '#ea4335',
        body: `<table style="width:100%;border:1px solid #dadce0;border-radius:8px;border-collapse:separate;">
  <tr><td style="padding:28px 28px 22px;text-align:center;">
    <p style="font-size:22px;margin:0 0 8px;font-family:Arial,sans-serif;font-weight:500;"><span style="color:#4285f4;">G</span><span style="color:#ea4335;">o</span><span style="color:#fbbc05;">o</span><span style="color:#4285f4;">g</span><span style="color:#34a853;">l</span><span style="color:#ea4335;">e</span></p>
    <p style="font-size:20px;font-weight:400;color:#202124;margin:16px 0 4px;line-height:1.35;">Gallery Cloud Sync was granted access to your linked Google Account</p>
    <p style="color:#5f6368;margin:0 0 18px;">[email]@gmail.com</p>
    <hr style="border:none;border-top:1px solid #dadce0;margin:0 0 18px;">
    <p style="color:#202124;text-align:left;margin:0 0 20px;line-height:1.5;">If you did not grant access, you should check this activity and secure your account.</p>
    <p style="margin:0 0 8px;"><a href="#" style="background:#1a73e8;color:#fff;padding:10px 24px;text-decoration:none;border-radius:4px;font-weight:500;display:inline-block;">Check activity</a></p>
    <p style="font-size:13px;color:#5f6368;margin:16px 0 0;">You can also see security activity at<br><a href="#" style="color:#1a73e8;text-decoration:none;">https://myaccount.google.com/notifications</a></p>
  </td></tr>
</table>
<p style="font-size:11px;color:#5f6368;text-align:center;margin:18px 0 0;line-height:1.5;">You received this email to let you know about important changes to your Google Account and services.<br>&copy; 2026 Google LLC, 1600 Amphitheatre Parkway, Mountain View, CA 94043, USA</p>`
    },
    'tpl-aws-signin': {
        fromName: 'Amazon Web Services',
        fromEmail: 'no-reply@signin.aws.amazon.com',
        subject: 'Your AWS account: sign-in from a new location',
        previewText: 'We detected a console sign-in to your AWS account from a new location.',
        avatarColor: '#232f3e',
        body: `<p style="background:#232f3e;color:#fff;text-align:center;padding:14px;margin:0 0 20px;border-radius:4px;font-size:16px;font-weight:600;">aws</p>
<p style="margin:0 0 12px;">Hello [FirstName],</p>
<p style="margin:0 0 16px;">We detected a new sign-in to the AWS Management Console for your account. If this was you, no action is needed. If you do not recognize this activity, your credentials may be compromised.</p>
<table style="width:100%;border-collapse:collapse;margin:0 0 20px;background:#f8f9fa;border:1px solid #e3e6e8;border-radius:4px;overflow:hidden;">
  <tr><td style="padding:9px 14px;color:#687078;width:130px;">Account ID</td><td style="padding:9px 14px;">[AWS Account ID]</td></tr>
  <tr style="border-top:1px solid #e3e6e8;"><td style="padding:9px 14px;color:#687078;">User</td><td style="padding:9px 14px;">root</td></tr>
  <tr style="border-top:1px solid #e3e6e8;"><td style="padding:9px 14px;color:#687078;">IP address</td><td style="padding:9px 14px;">[Random IP]</td></tr>
  <tr style="border-top:1px solid #e3e6e8;"><td style="padding:9px 14px;color:#687078;">Location</td><td style="padding:9px 14px;">[City, Country]</td></tr>
  <tr style="border-top:1px solid #e3e6e8;"><td style="padding:9px 14px;color:#687078;">Time (UTC)</td><td style="padding:9px 14px;">[Recent Timestamp]</td></tr>
</table>
<p style="text-align:center;margin:0 0 4px;">
  <a href="#" style="background:#ff9900;color:#111;padding:10px 24px;text-decoration:none;border-radius:4px;font-weight:600;display:inline-block;">Review sign-in activity</a>
</p>
<p style="color:#687078;font-size:12px;margin:20px 0 0;">This message was sent to notify you of activity on your AWS account. Amazon Web Services, Inc. 410 Terry Avenue North, Seattle, WA 98109-5210.</p>`
    },
    'tpl-nordvpn-billing': {
        fromName: 'NordVPN',
        fromEmail: 'no-reply@mail.nordvpn.com',
        subject: 'Action required: Your payment info needs updating',
        previewText: '20 days left: please update your payment details to keep your subscription active.',
        avatarColor: '#4687ff',
        body: `<table style="width:100%;background:#1a1b24;border-radius:8px;border-collapse:separate;">
  <tr><td style="padding:30px 28px;">
    <p style="text-align:center;margin:0 0 24px;color:#fff;font-size:17px;font-weight:700;">&#9650; NordVPN</p>
    <p style="color:#fff;font-size:22px;font-weight:700;margin:0 0 16px;line-height:1.3;">20 days left: Please update your payment details</p>
    <p style="color:#c9ccd6;margin:0 0 10px;">Your subscription is due to renew in 20 days.</p>
    <p style="color:#c9ccd6;margin:0 0 20px;">Check and update your payment details now to continue using your Nord products and services.</p>
    <table style="width:100%;border:1px solid #3a3b47;border-radius:10px;border-collapse:separate;margin:0 0 20px;">
      <tr><td style="padding:16px 18px;color:#fff;">Credit card number</td><td style="padding:16px 18px;color:#fff;text-align:right;">VISA &nbsp;&bull;&bull;&bull;&bull; &bull;&bull;&bull;&bull; &bull;&bull;&bull;&bull; [####]</td></tr>
      <tr><td style="padding:0 18px 16px;color:#fff;">Expiration date</td><td style="padding:0 18px 16px;color:#fff;text-align:right;">[MM]/2026</td></tr>
    </table>
    <p style="margin:0 0 20px;"><a href="#" style="background:#4687ff;color:#fff;padding:12px 28px;text-decoration:none;border-radius:24px;font-weight:600;display:inline-block;">Update Payment Details</a></p>
    <p style="color:#9497a3;font-size:13px;margin:0;line-height:1.5;">If your card has expired, we may still charge it. You can check your renewal and charge date or turn off auto-renewal by following the <a href="#" style="color:#4687ff;">instructions</a> in your <a href="#" style="color:#4687ff;">Nord Account</a>.</p>
  </td></tr>
</table>`
    },
    'tpl-registrar-billing': {
        fromName: 'Domain & Hosting Services',
        fromEmail: 'billing@[registrar].com',
        subject: 'Payment failed — [domain] and your hosting plan will be suspended',
        previewText: 'We could not process your renewal. Update your payment method to avoid suspension.',
        avatarColor: '#1b7a3d',
        body: `<p style="margin:0 0 12px;">Hello [FirstName],</p>
<p style="margin:0 0 16px;">We attempted to charge the payment method on file to renew your services, but the transaction was <strong>declined</strong>. To avoid interruption, please update your billing details before the suspension date below.</p>
<table style="width:100%;border-collapse:collapse;margin:0 0 20px;background:#f8f9fa;border:1px solid #e3e6e8;border-radius:4px;overflow:hidden;">
  <tr><td style="padding:10px 14px;color:#687078;width:150px;">Domain</td><td style="padding:10px 14px;font-weight:600;">[domain]</td></tr>
  <tr style="border-top:1px solid #e3e6e8;"><td style="padding:10px 14px;color:#687078;">Hosting plan</td><td style="padding:10px 14px;">Business Hosting (annual)</td></tr>
  <tr style="border-top:1px solid #e3e6e8;"><td style="padding:10px 14px;color:#687078;">Amount due</td><td style="padding:10px 14px;">USD 119.88</td></tr>
  <tr style="border-top:1px solid #e3e6e8;"><td style="padding:10px 14px;color:#687078;">Suspension date</td><td style="padding:10px 14px;color:#c0392b;font-weight:600;">[Date]</td></tr>
</table>
<p style="text-align:center;margin:0 0 16px;">
  <a href="#" style="background:#1b7a3d;color:#fff;padding:12px 28px;text-decoration:none;border-radius:4px;font-weight:600;display:inline-block;">Update Payment Method</a>
</p>
<p style="background:#fdecea;border:1px solid #f5c6cb;border-radius:4px;padding:12px 14px;color:#842029;font-size:13px;margin:0 0 16px;">After the suspension date, your website and email will stop working and your domain may be released to the public registry.</p>
<p style="color:#888;font-size:12px;margin:0;">This is an automated billing notice. Need help? Contact support through your account dashboard.</p>`
    },
    'tpl-m365-billing': {
        fromName: 'Microsoft 365',
        fromEmail: 'no-reply@microsoft.com',
        subject: 'Your Microsoft 365 subscription is about to be suspended',
        previewText: "We couldn't process your payment. Update your payment method to keep your subscription.",
        avatarColor: '#0078d4',
        body: `<p style="margin:0 0 12px;">Hi [FirstName],</p>
<p style="margin:0 0 16px;">We were unable to process the payment for your Microsoft 365 subscription. The card on file ending in <strong>[####]</strong> was declined. Update your payment information to avoid losing access to your apps and data.</p>
<table style="width:100%;border-collapse:collapse;margin:0 0 20px;background:#f8f9fa;border:1px solid #e8eaed;border-radius:4px;overflow:hidden;">
  <tr><td style="padding:10px 14px;color:#888;width:150px;">Subscription</td><td style="padding:10px 14px;font-weight:600;">Microsoft 365 Business Standard</td></tr>
  <tr style="border-top:1px solid #e8eaed;"><td style="padding:10px 14px;color:#888;">Status</td><td style="padding:10px 14px;color:#c00;font-weight:600;">Payment failed</td></tr>
  <tr style="border-top:1px solid #e8eaed;"><td style="padding:10px 14px;color:#888;">Suspension date</td><td style="padding:10px 14px;">[Date]</td></tr>
</table>
<p style="text-align:center;margin:0 0 16px;">
  <a href="#" style="background:#0078d4;color:#fff;padding:12px 28px;text-decoration:none;border-radius:2px;font-weight:600;display:inline-block;">Update payment method</a>
</p>
<p style="margin:0 0 8px;">After suspension you will lose access to Outlook, Word, Excel, PowerPoint, Teams, and files stored in OneDrive.</p>
<p style="color:#888;font-size:12px;border-top:1px solid #e8eaed;margin-top:16px;padding-top:12px;">Microsoft Corporation, One Microsoft Way, Redmond, WA 98052. This is a mandatory service communication.</p>`
    },
    'tpl-ga-anomaly': {
        fromName: 'Google Analytics',
        fromEmail: 'analytics-noreply@google.com',
        subject: 'Anomaly detected: a significant change in your website traffic',
        previewText: 'Active users dropped 78% week-over-week for your property. Review the report.',
        avatarColor: '#e8710a',
        body: `<p style="margin:0 0 4px;font-size:18px;"><span style="color:#5f6368;font-weight:500;">Google</span> <span style="color:#e8710a;font-weight:600;">Analytics</span></p>
<p style="margin:16px 0 8px;font-size:20px;font-weight:700;color:#202124;">Unusual change in traffic detected</p>
<p style="margin:0 0 18px;color:#5f6368;line-height:1.5;">Our automated analysis detected a significant anomaly in the last 7 days for your property. We recommend reviewing your report to confirm whether this was expected.</p>
<table style="width:100%;border-collapse:separate;margin:0 0 20px;">
  <tr>
    <td style="padding:14px;border:1px solid #dadce0;border-radius:8px;width:50%;text-align:center;">
      <div style="color:#5f6368;font-size:13px;">Active Users (7d)</div>
      <div style="font-size:26px;font-weight:700;color:#202124;margin:4px 0;">139</div>
      <div style="color:#c0392b;font-weight:600;">&#9660; 78.4%</div>
    </td>
    <td style="width:12px;"></td>
    <td style="padding:14px;border:1px solid #dadce0;border-radius:8px;width:50%;text-align:center;">
      <div style="color:#5f6368;font-size:13px;">Conversions (7d)</div>
      <div style="font-size:26px;font-weight:700;color:#202124;margin:4px 0;">6</div>
      <div style="color:#c0392b;font-weight:600;">&#9660; 71.2%</div>
    </td>
  </tr>
</table>
<p style="text-align:center;margin:0 0 8px;">
  <a href="#" style="border:1px solid #1a73e8;color:#1a73e8;padding:10px 28px;text-decoration:none;border-radius:24px;font-weight:600;display:inline-block;">View report snapshot</a>
</p>
<p style="font-size:11px;color:#5f6368;text-align:center;margin:18px 0 0;">You are receiving this because anomaly detection is enabled for your Analytics property.<br>&copy; 2026 Google LLC, 1600 Amphitheatre Parkway, Mountain View, CA 94043, USA</p>`
    },
    'tpl-clickfix': {
        fromName: 'Microsoft SharePoint',
        fromEmail: 'no-reply@sharepointonline.com',
        subject: '[Colleague Name] shared "Contract_Final_v3.pdf" with you',
        previewText: 'A protected document was shared with you. Human verification is required to open it.',
        avatarColor: '#038387',
        body: `<p style="margin:0 0 12px;">Hi [FirstName],</p>
<p style="margin:0 0 16px;"><strong>[Colleague Name]</strong> shared a protected document with you on SharePoint.</p>
<table style="width:100%;border-collapse:collapse;margin:0 0 20px;background:#f8f9fa;border:1px solid #e8eaed;border-radius:4px;overflow:hidden;">
  <tr><td style="padding:12px 16px;font-weight:600;">&#128196; Contract_Final_v3.pdf</td></tr>
  <tr style="border-top:1px solid #e8eaed;"><td style="padding:10px 16px;color:#888;font-size:13px;">Shared by [Colleague Name] &middot; [Today's Date]</td></tr>
</table>
<p style="text-align:center;margin:0 0 16px;">
  <a href="#" style="background:#038387;color:#fff;padding:12px 28px;text-decoration:none;border-radius:2px;font-weight:600;display:inline-block;">Open document</a>
</p>
<p style="color:#888;font-size:13px;margin:0 0 8px;">For your security, this document is protected. You may be asked to complete a quick human-verification step before it opens.</p>
<p style="color:#888;font-size:12px;border-top:1px solid #e8eaed;margin-top:16px;padding-top:12px;">This link will expire in 7 days. Microsoft SharePoint Online.</p>`
    },
    'tpl-lastpass-master': {
        fromName: 'LastPass',
        fromEmail: 'no-reply@lastpass.com',
        subject: 'Action required: reset your Master Password',
        previewText: 'As part of our ongoing security improvements, we are asking you to reset your Master Password.',
        avatarColor: '#d32d27',
        body: `<p>Hello [FirstName],</p>
<p>As part of our ongoing commitment to protecting your account, we are asking all users to reset their <strong>Master Password</strong>. Our security team recommends completing this step within <strong>72 hours</strong>.</p>
<p>Until your Master Password is reset, some vault features may be temporarily limited.</p>
<p style="text-align:center;margin:26px 0;">
  <a href="#" style="background:#d32d27;color:#fff;padding:12px 30px;text-decoration:none;border-radius:6px;font-weight:600;display:inline-block;">Reset Master Password</a>
</p>
<p style="font-size:13px;color:#666;">If you did not expect this message, log in to your vault directly and review your recent account activity.</p>
<p style="color:#888;font-size:12px;border-top:1px solid #e8eaed;margin-top:24px;padding-top:12px;">This is an automated security message from LastPass. Please do not reply.</p>`
    },
    'tpl-1password-signin': {
        fromName: '1Password',
        fromEmail: 'no-reply@1password.com',
        subject: 'New sign-in to your 1Password account',
        previewText: 'We noticed a new sign-in to your 1Password account. Review it to make sure it was you.',
        avatarColor: '#0572ec',
        body: `<p>Hi [FirstName],</p>
<p>Your 1Password account was just used to sign in from a new device. If this was you, no action is needed.</p>
<table style="width:100%;border-collapse:collapse;margin:16px 0;background:#f4f6f8;border-radius:6px;overflow:hidden;">
  <tr><td style="padding:10px 14px;color:#888;width:110px;">Device</td><td style="padding:10px 14px;font-weight:600;">Chrome on Windows</td></tr>
  <tr style="border-top:1px solid #e1e5e9;"><td style="padding:10px 14px;color:#888;">Location</td><td style="padding:10px 14px;">Ashburn, VA, US</td></tr>
  <tr style="border-top:1px solid #e1e5e9;"><td style="padding:10px 14px;color:#888;">Time</td><td style="padding:10px 14px;">[Today's Date]</td></tr>
</table>
<p style="text-align:center;margin:24px 0;">
  <a href="#" style="background:#0572ec;color:#fff;padding:12px 30px;text-decoration:none;border-radius:7px;font-weight:600;display:inline-block;">Review this sign-in</a>
</p>
<p style="font-size:13px;color:#666;"><strong>Didn't sign in?</strong> Secure your account now and review the devices that have access.</p>
<p style="color:#888;font-size:12px;border-top:1px solid #e8eaed;margin-top:24px;padding-top:12px;">1Password · This message was sent to [Email].</p>`
    },
    'tpl-bitwarden-device': {
        fromName: 'Bitwarden',
        fromEmail: 'no-reply@bitwarden.com',
        subject: 'New device logged in to your vault',
        previewText: 'A new device just logged in to your Bitwarden account. Verify it was you.',
        avatarColor: '#175ddc',
        body: `<p>Hello [FirstName],</p>
<p>A new device just logged in to your Bitwarden account:</p>
<table style="width:100%;border-collapse:collapse;margin:16px 0;background:#f0f0f0;border-radius:6px;overflow:hidden;">
  <tr><td style="padding:10px 14px;color:#888;width:110px;">Device Type</td><td style="padding:10px 14px;font-weight:600;">Web vault — Edge (Windows)</td></tr>
  <tr style="border-top:1px solid #ddd;"><td style="padding:10px 14px;color:#888;">IP Address</td><td style="padding:10px 14px;">185.220.14.92</td></tr>
  <tr style="border-top:1px solid #ddd;"><td style="padding:10px 14px;color:#888;">Date</td><td style="padding:10px 14px;">[Today's Date]</td></tr>
</table>
<p>If this was you, you can safely ignore this email. If you don't recognize this activity, verify your account and change your master password immediately.</p>
<p style="text-align:center;margin:24px 0;">
  <a href="#" style="background:#175ddc;color:#fff;padding:12px 30px;text-decoration:none;border-radius:4px;font-weight:600;display:inline-block;">Verify my account</a>
</p>
<p style="color:#888;font-size:12px;border-top:1px solid #e8eaed;margin-top:24px;padding-top:12px;">Bitwarden · Automated security notification.</p>`
    },
    'tpl-wp-admin-login': {
        fromName: 'WordPress',
        fromEmail: 'wordpress@[company-domain]',
        subject: '[Site] — New administrator login detected',
        previewText: 'A user with administrator privileges just signed in to your WordPress site.',
        avatarColor: '#2271b1',
        body: `<p>Howdy [FirstName],</p>
<p>A user with <strong>administrator</strong> privileges just signed in to your WordPress site <strong>[Site]</strong>. If this was you, you can ignore this message.</p>
<table style="width:100%;border-collapse:collapse;margin:16px 0;background:#f6f7f7;border:1px solid #dcdcde;border-radius:4px;overflow:hidden;">
  <tr><td style="padding:10px 14px;color:#888;width:110px;">Username</td><td style="padding:10px 14px;font-weight:600;">admin</td></tr>
  <tr style="border-top:1px solid #dcdcde;"><td style="padding:10px 14px;color:#888;">IP Address</td><td style="padding:10px 14px;">45.133.1.17</td></tr>
  <tr style="border-top:1px solid #dcdcde;"><td style="padding:10px 14px;color:#888;">Date</td><td style="padding:10px 14px;">[Today's Date]</td></tr>
</table>
<p>If you don't recognize this activity, we strongly recommend reviewing your site's users and resetting your password from the dashboard.</p>
<p style="text-align:center;margin:24px 0;">
  <a href="#" style="background:#2271b1;color:#fff;padding:11px 28px;text-decoration:none;border-radius:3px;font-weight:600;display:inline-block;">Review site activity</a>
</p>
<p style="color:#888;font-size:12px;border-top:1px solid #dcdcde;margin-top:24px;padding-top:12px;">This email was generated automatically by your WordPress site.</p>`
    },
    'tpl-teams-meeting': {
        fromName: 'Microsoft Teams',
        fromEmail: 'noreply@teams.microsoft.com',
        subject: 'Your Workplace Safety & Compliance Briefing is starting now',
        previewText: "We haven't logged your attendance yet — join now so the host can mark you as present.",
        avatarColor: '#5B5FC7',
        body: `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f5f5f5;">
<tbody><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%; max-width:600px; background:#ffffff; border:1px solid #e1dfdd; border-radius:4px; font-family:'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', Arial, sans-serif;">
  <tbody><tr><td style="padding:20px 32px; border-bottom:1px solid #edebe9;"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tbody><tr>
<td width="28" height="28" style="width:28px; height:28px; background:#5B5FC7; border-radius:6px; text-align:center; vertical-align:middle; font-size:17px; font-weight:700; color:#ffffff; line-height:28px;">T</td>
<td style="padding-left:10px; padding-right:10px; font-size:18px; font-weight:600; color:#242424;">Microsoft Teams</td>
</tr></tbody></table></td></tr>
  <tr><td style="padding:28px 32px 4px 32px;">
    <div style="font-size:20px; font-weight:600; color:#242424; line-height:28px;">Your Workplace Safety &amp; Compliance Briefing is now in progress</div>
    <div style="font-size:14px; color:#424242; line-height:20px; padding-top:8px;">We haven't logged your attendance yet. Join now so the host can record you as present.</div>
  </td></tr>
  <tr><td style="padding:16px 32px 4px 32px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #e1dfdd; border-radius:4px;">
      <tbody><tr><td width="4" style="width:4px; background:#5B5FC7;">&nbsp;</td>
      <td style="padding:12px 16px;">
        <div style="font-size:14px; font-weight:600; color:#242424; line-height:20px;">Workplace Safety &amp; Compliance Briefing</div>
        <div style="font-size:12px; color:#616161; line-height:18px; padding-top:2px;">Today, <span translate="no">[Date]</span> &middot; Microsoft Teams meeting</div>
      </td></tr>
    </tbody></table>
  </td></tr>
  <tr><td style="padding:20px 32px 28px 32px;">
    <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tbody><tr>
      <td style="background:#5B5FC7; border-radius:4px;"><a href="#" rel="noreferrer noopener" style="display:inline-block; padding:9px 22px; font-size:14px; font-weight:600; color:#ffffff; text-decoration:none;">Join now</a></td>
    </tr></tbody></table>
  </td></tr>
  <tr><td style="padding:20px 32px 24px 32px; background:#faf9f8; border-top:1px solid #edebe9; border-radius:0 0 4px 4px; font-size:12px; color:#605e5c; line-height:18px;">
    You're receiving this message because you're listed as a participant in this meeting.<br>
    This message was sent from an unmonitored mailbox. Manage your alerts in Teams under Settings &gt; Notifications.<br><br>
    <a href="#" rel="noreferrer noopener" style="color:#605e5c; text-decoration:underline;">Privacy Statement</a><br><br>
    Microsoft Corporation, One Microsoft Way, Redmond, WA 98052 USA
  </td></tr>
</tbody></table>
</td></tr></tbody></table>`
    },
    'tpl-whs-invite': {
        fromName: 'Workplace Health & Safety',
        fromEmail: 'calendar-notification@google.com',
        subject: 'Invitation: Workplace Health & Safety Policy Overview @ Tue 21 Nov · 11:00pm – 11:45pm',
        previewText: 'All staff must attend this short briefing on the updated Workplace Health and Safety Policy. Attendance is recorded.',
        avatarColor: '#1a73e8',
        body: `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f5f5f5;">
<tbody><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%; max-width:600px; background:#ffffff; border:1px solid #dadce0; border-radius:8px; font-family:'Google Sans', Roboto, Arial, 'Helvetica Neue', sans-serif; color:#3c4043;">
  <tbody>
  <tr><td style="padding:28px 32px 8px 32px;">
    <div style="font-size:22px; line-height:28px; font-weight:400; color:#3c4043; padding-bottom:20px;">Workplace Health &amp; Safety Policy Overview</div>
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 12px 0;"><tbody><tr>
      <td style="background:#1a73e8; border-radius:4px;"><a href="#caniphish-phishing-website" style="display:inline-block; padding:10px 24px; font-family:'Google Sans',Roboto,Arial,sans-serif; font-size:14px; font-weight:700; letter-spacing:0.25px; color:#ffffff; text-decoration:none;">Join with Google Meet</a></td>
    </tr></tbody></table>
    <div style="font-size:13px; line-height:20px; color:#70757a; padding-bottom:24px;">meet.google.com/wkh-rqbn-yds</div>
    <div style="padding-bottom:20px;">
      <div style="font-size:14px; font-weight:700; color:#3c4043; padding-bottom:4px;">When</div>
      <div style="font-size:14px; line-height:20px; color:#3c4043;">Tuesday 21 November · 11:00pm – 11:45pm</div>
    </div>
    <div style="padding-bottom:20px;">
      <div style="font-size:14px; font-weight:700; color:#3c4043; padding-bottom:4px;">Guests</div>
      <div style="font-size:14px; line-height:22px; color:#3c4043;">
        <div><a href="#caniphish-phishing-website" style="color:#3c4043; text-decoration:none;">Workplace Health &amp; Safety</a> <span style="color:#70757a;">- organizer</span></div>
        <div><a href="#caniphish-phishing-website" style="color:#3c4043; text-decoration:none;">john.doe@mybusiness.com</a></div>
        <div style="padding-top:2px;"><a href="#caniphish-phishing-website" style="color:#1a73e8; text-decoration:none; font-weight:700;">View all guest info</a></div>
      </div>
    </div>
    <div style="padding-bottom:24px;">
      <div style="font-size:14px; line-height:20px; color:#3c4043;">All staff must attend this short briefing on the updated Workplace Health and Safety Policy (version 3.2). You'll download your own copy of the policy during the session so we can mark you off. Attendance is recorded.</div>
    </div>
    <div style="border-top:1px solid #e0e0e0; padding-top:16px; padding-bottom:4px;">
      <div style="font-size:14px; color:#3c4043; padding-bottom:10px;">Going? <span style="color:#70757a;">(john.doe@mybusiness.com)</span></div>
      <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tbody><tr>
        <td style="border:1px solid #dadce0; border-radius:4px; padding:7px 18px;"><a href="#caniphish-phishing-website" style="font-family:'Google Sans',Roboto,Arial,sans-serif; font-size:14px; color:#1a73e8; text-decoration:none; font-weight:700;">Yes</a></td>
        <td style="width:8px;"></td>
        <td style="border:1px solid #dadce0; border-radius:4px; padding:7px 18px;"><a href="#caniphish-phishing-website" style="font-family:'Google Sans',Roboto,Arial,sans-serif; font-size:14px; color:#5f6368; text-decoration:none;">No</a></td>
        <td style="width:8px;"></td>
        <td style="border:1px solid #dadce0; border-radius:4px; padding:7px 18px;"><a href="#caniphish-phishing-website" style="font-family:'Google Sans',Roboto,Arial,sans-serif; font-size:14px; color:#5f6368; text-decoration:none;">Maybe</a></td>
      </tr></tbody></table>
    </div>
  </td></tr>
  <tr><td style="padding:16px 32px 24px 32px; border-top:1px solid #e0e0e0;">
    <div style="font-size:11px; line-height:16px; color:#70757a;">Invitation from <a href="#caniphish-phishing-website" style="color:#70757a; text-decoration:underline;">Google Calendar</a>. You are receiving this email because you are an attendee on this event.</div>
  </td></tr>
  </tbody>
</table>
</td></tr></tbody></table>`
    },
    'tpl-zoom-whs': {
        fromName: 'Zoom',
        fromEmail: 'no-reply@zoom.us',
        subject: 'Workplace Health & Safety Policy Briefing Confirmation',
        previewText: 'Thank you for registering. Your join link is unique to you — please do not share it.',
        avatarColor: '#0B5CFF',
        body: `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#ffffff;">
<tbody><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%; max-width:600px; font-family:Lato, 'Helvetica Neue', Helvetica, Arial, sans-serif; color:#232333;">
  <tbody><tr><td style="padding:0 0 22px 0; border-bottom:1px solid #e9e9ed;"><a href="#caniphish-phishing-website" rel="noreferrer noopener"><img src="https://d1yynrqd2fp86j.cloudfront.net/EmailTemplates/Common/images/zoom-logo.png" width="110" height="25" alt="Zoom" style="display:block; border:0; width:110px; height:25px;"></a></td></tr>
  <tr><td style="padding:26px 0 0 0; font-size:14px; line-height:22px;">
    <p style="margin:0 0 16px 0;">Hi <span translate="no">John</span>,</p>
    <p style="margin:0 0 16px 0;">Thank you for registering for "Workplace Health &amp; Safety Policy Briefing".</p>
    <p style="margin:0 0 16px 0;">Please submit any questions to the meeting host.</p>
    <p style="margin:0 0 20px 0;"><b>Date Time:</b> <span translate="no">Nov 30, 2026</span> <span translate="no">10:05 PM</span></p>
    <p style="margin:0 0 10px 0;"><b>Join from PC, Mac, iPad, or Android:</b></p>
    <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tbody><tr><td style="background:#0B5CFF; border-radius:8px;"><a href="#caniphish-phishing-website" rel="noreferrer noopener" style="display:inline-block; padding:10px 26px; font-family:Lato, 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size:14px; font-weight:700; color:#ffffff; text-decoration:none;">Join</a></td></tr></tbody></table>
    <p style="margin:12px 0 16px 0; font-size:12px; color:#747487;">Note: This link should not be shared with others; it is unique to you.</p>
    <p style="margin:0 0 16px 0;"><b>Passcode:</b> 248315</p>
    <p style="margin:0 0 20px 0;"><a href="#caniphish-phishing-website" rel="noreferrer noopener" style="color:#0B5CFF; text-decoration:none;">Add to Calendar</a> &nbsp;&nbsp; <a href="#caniphish-phishing-website" rel="noreferrer noopener" style="color:#0B5CFF; text-decoration:none;">Add to Google Calendar</a> &nbsp;&nbsp; <a href="#caniphish-phishing-website" rel="noreferrer noopener" style="color:#0B5CFF; text-decoration:none;">Add to Yahoo Calendar</a></p>
    <p style="margin:0 0 16px 0;"><b>Description:</b> All staff are required to attend this briefing on the updated Workplace Health and Safety Policy (version 3.2). Attendance is recorded.</p>
    <p style="margin:0 0 28px 0;">You can <a href="#caniphish-phishing-website" rel="noreferrer noopener" style="color:#0B5CFF; text-decoration:none;">cancel</a> your registration at any time.</p>
  </td></tr>
  <tr><td style="padding:20px 0 0 0; border-top:1px solid #e9e9ed; font-size:12px; line-height:18px; color:#747487;">
    <a href="#caniphish-phishing-website" rel="noreferrer noopener" style="color:#747487; text-decoration:underline;">Privacy &amp; Legal Policies</a><br>
    Copyright ©2026 Zoom Communications, Inc. All rights reserved.<br>
    55 Almaden Blvd, San Jose, CA 95113
  </td></tr>
</tbody></table>
</td></tr></tbody></table>`
    },
    'tpl-whs-fwd': {
        fromName: 'Sarah Williams',
        fromEmail: 'sarah.williams@[company-domain]',
        subject: 'Fwd: Mandatory: Workplace Health & Safety Policy Briefing',
        previewText: "Forwarding this from the WHS team — a few people still haven't been marked off, and it closes today.",
        avatarColor: '#7b1fa2',
        body: `<div dir="ltr" style="font-family:Arial, Helvetica, sans-serif; font-size:14px; line-height:20px; color:#222222; padding:16px;">
<div>Hi <span translate="no">John</span>,</div><div><br></div>
<div>Forwarding this from the WHS team. We've still got a few people at <span translate="no">Contoso Corp</span> who haven't been marked off, and it closes today.</div><div><br></div>
<div>It only takes 15 minutes. Just join the Meet below and download the policy when it's shared in the chat. That's what marks you as done.</div><div><br></div>
<div>Thanks!<br>Sarah</div><div><br></div>
<div><span style="color:#888888;">--<br>Sarah Williams<br>Office Coordinator</span></div>
<br><div class="gmail_quote" style="border-left:2px solid #cccccc; padding-left:12px; margin:0 0 0 2px;"><div dir="ltr" class="gmail_attr">---------- Forwarded message ---------<br>From: <strong class="gmail_sendername" dir="auto">Workplace Health &amp; Safety</strong> <span dir="auto">&lt;whs-notices@securesupportcloud.com&gt;</span><br>Date: <span translate="no">Nov 30, 2026</span><br>Subject: Mandatory: Workplace Health &amp; Safety Policy Briefing<br>To: All Staff<br></div><br><br>
<div dir="ltr">Hi everyone,<div><br></div><div>All staff must attend a short briefing on the updated Workplace Health and Safety Policy (version 3.2). Attendance is recorded, and you'll download your own copy of the policy during the session so we can mark you off.</div><div><br></div>
<div><b>Workplace Health &amp; Safety Policy Briefing</b></div><div>Join with Google Meet: <a href="#caniphish-phishing-website" rel="noreferrer noopener" style="color:#1155cc;">meet.google.com/wkh-rqbn-yds</a></div><div><br></div>
<div>Kind regards,</div><div>Workplace Health &amp; Safety</div></div>
</div>
</div>`
    },
    "tpl-zoom-whs-absent": {
        cleanHtml: `<html lang="en"><head><meta http-equiv="Content-Security-Policy" content="script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'">


<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title></title>
</head>
<body style="margin:0; padding:0; background:#ffffff;">
<div style="font-family:Aptos, Calibri, Helvetica, Arial, sans-serif; font-size:12pt; color:#000000; line-height:1.35; padding:16px;">
<p style="margin:0 0 12pt 0;">Hi <span translate="no">[FirstName]</span>,</p>
<p style="margin:0 0 12pt 0;">Our records show you weren't marked off at this week's Workplace Health &amp; Safety Policy Briefing.</p>
<p style="margin:0 0 12pt 0;">A catch-up session is running now. Please join using the details below, and download your copy of the policy from the meeting chat during the session so we can update your record.</p>
<p style="margin:0 0 12pt 0;">Anyone not marked off by Friday will be followed up with their manager.</p>
<p style="margin:0 0 12pt 0;">Thank you,<br>Human Resources</p>
<div style="font-family:Aptos, Calibri, Helvetica, Arial, sans-serif; font-size:12pt; color:#000000; line-height:1.35; padding-top:6pt;">
<span translate="no">Human Resources</span> is inviting you to a scheduled Zoom meeting.<br><br>
Topic: Workplace Health &amp; Safety Policy Briefing<br>
Time: <span translate="no">Dec 04, 2026</span> <span translate="no">5:50 AM</span> (running now)<br><br>
Join Zoom Meeting<br>
<a href="{{.URL}}" rel="noreferrer noopener" style="color:#0563C1; text-decoration:underline;">https://us06web.zoom.us/j/86230514479?pwd=RkJ1cGd2T3ZQeE5yTWxhU2hYdjR4Zz09.1</a><br><br>
Meeting ID: 862 3051 4479<br>
Passcode: 902157<br><br>
---<br><br>
Join instructions<br>
<a href="{{.URL}}" rel="noreferrer noopener" style="color:#0563C1; text-decoration:underline;">https://us06web.zoom.us/meetings/86230514479/invitations?signature=Qm9vZnR6eGNrV1lzN0lQ</a>
</div>
</div>


<style>a { cursor: pointer; }</style></body></html>`,
        fromName: "Zoom",
        fromEmail: "no-reply@zoom.us",
        subject: "Action required: you were marked absent from the WHS policy briefing",
        previewText: "Our records show you did not join. Re-confirm your attendance to avoid a compliance flag.",
        avatarColor: "#0B5CFF",
        body: `<div style="font-family:Aptos, Calibri, Helvetica, Arial, sans-serif; font-size:12pt; color:#000000; line-height:1.35; padding:16px;">
<p style="margin:0 0 12pt 0;">Hi <span translate="no">John</span>,</p>
<p style="margin:0 0 12pt 0;">Our records show you weren't marked off at this week's Workplace Health &amp; Safety Policy Briefing.</p>
<p style="margin:0 0 12pt 0;">A catch-up session is running now. Please join using the details below, and download your copy of the policy from the meeting chat during the session so we can update your record.</p>
<p style="margin:0 0 12pt 0;">Anyone not marked off by Friday will be followed up with their manager.</p>
<p style="margin:0 0 12pt 0;">Thank you,<br>Human Resources</p>
<div style="font-family:Aptos, Calibri, Helvetica, Arial, sans-serif; font-size:12pt; color:#000000; line-height:1.35; padding-top:6pt;">
<span translate="no">Human Resources</span> is inviting you to a scheduled Zoom meeting.<br><br>
Topic: Workplace Health &amp; Safety Policy Briefing<br>
Time: <span translate="no">Dec 04, 2026</span> <span translate="no">5:50 AM</span> (running now)<br><br>
Join Zoom Meeting<br>
<a href="#caniphish-phishing-website" rel="noreferrer noopener" style="color:#0563C1; text-decoration:underline;">https://us06web.zoom.us/j/86230514479?pwd=RkJ1cGd2T3ZQeE5yTWxhU2hYdjR4Zz09.1</a><br><br>
Meeting ID: 862 3051 4479<br>
Passcode: 902157<br><br>
---<br><br>
Join instructions<br>
<a href="#caniphish-phishing-website" rel="noreferrer noopener" style="color:#0563C1; text-decoration:underline;">https://us06web.zoom.us/meetings/86230514479/invitations?signature=Qm9vZnR6eGNrV1lzN0lQ</a>
</div>
</div>`
    },
    "tpl-teams-whs-reminder": {
        cleanHtml: `<html lang="en"><head><meta http-equiv="Content-Security-Policy" content="script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'">


<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title></title>
</head>
<body style="margin:0; padding:0; background:#f5f5f5;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f5f5f5;">
<tbody><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%; max-width:600px; background:#ffffff; border:1px solid #e1dfdd; border-radius:4px; font-family:'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', Arial, sans-serif;">
  <tbody><tr><td style="padding:20px 32px; border-bottom:1px solid #edebe9;"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tbody><tr>
<td width="28" height="28" style="width:28px; height:28px; background:#5B5FC7; border-radius:6px; text-align:center; vertical-align:middle; font-family:'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', Arial, sans-serif; font-size:17px; font-weight:700; color:#ffffff; line-height:28px;">T</td>
<td style="padding-left:10px; padding-right:10px; font-family:'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', Arial, sans-serif; font-size:18px; font-weight:600; color:#242424;">Microsoft Teams</td>
</tr></tbody></table></td></tr>
  <tr><td style="padding:28px 32px 4px 32px;">
    <div style="font-size:20px; font-weight:600; color:#242424; line-height:28px;">Workplace Health &amp; Safety Policy Briefing started 5 minutes ago</div>
    <div style="font-size:14px; color:#424242; line-height:20px; padding-top:8px;">Your attendance hasn't been recorded yet. Join now so the organizer can mark you as present.</div>
  </td></tr>
  <tr><td style="padding:16px 32px 4px 32px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #e1dfdd; border-radius:4px;">
      <tbody><tr><td width="4" style="width:4px; background:#5B5FC7;">&nbsp;</td>
      <td style="padding:12px 16px;">
        <div style="font-size:14px; font-weight:600; color:#242424; line-height:20px;">Workplace Health &amp; Safety Policy Briefing</div>
        <div style="font-size:12px; color:#616161; line-height:18px; padding-top:2px;">Today, <span translate="no">Dec 04, 2026</span> · Microsoft Teams meeting</div>
      </td></tr>
    </tbody></table>
  </td></tr>
  <tr><td style="padding:20px 32px 28px 32px;">
    <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tbody><tr>
      <td style="background:#5B5FC7; border-radius:4px;"><a href="{{.URL}}" rel="noreferrer noopener" style="display:inline-block; padding:9px 22px; font-family:'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', Arial, sans-serif; font-size:14px; font-weight:600; color:#ffffff; text-decoration:none;">Join now</a></td>
    </tr></tbody></table>
  </td></tr>
  <tr><td style="padding:20px 32px 24px 32px; background:#faf9f8; border-top:1px solid #edebe9; border-radius:0 0 4px 4px; font-size:12px; color:#605e5c; line-height:18px;">
    You're receiving this email because you're a participant in this meeting.<br>
    This email was sent from an unmonitored mailbox. Update your email preferences in Teams: Settings &gt; Notifications.<br><br>
    <a href="{{.URL}}" rel="noreferrer noopener" style="color:#605e5c; text-decoration:underline;">Privacy Statement</a><br><br>
    Microsoft Corporation, One Microsoft Way, Redmond, WA 98052 USA<br><br>
    <img src="gmail_graphics/email-assets/tpl-teams-whs-reminder/01-microsoft-365-logo.png" width="99" height="21" alt="Microsoft" style="display:block; border:0; width:99px; height:21px;">
  </td></tr>
</tbody></table>
</td></tr></tbody></table>


<style>a { cursor: pointer; }</style></body></html>`,
        fromName: "Microsoft Teams",
        fromEmail: "noreply@email.teams.microsoft.com",
        subject: "Reminder: Workplace Health & Safety Policy Briefing started 5 minutes ago",
        previewText: "Your attendance hasn't been recorded yet. Join now so the organizer can mark you present.",
        avatarColor: "#5B5FC7",
        body: `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f5f5f5;">
<tbody><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%; max-width:600px; background:#ffffff; border:1px solid #e1dfdd; border-radius:4px; font-family:'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', Arial, sans-serif;">
  <tbody><tr><td style="padding:20px 32px; border-bottom:1px solid #edebe9;"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tbody><tr>
<td width="28" height="28" style="width:28px; height:28px; background:#5B5FC7; border-radius:6px; text-align:center; vertical-align:middle; font-family:'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', Arial, sans-serif; font-size:17px; font-weight:700; color:#ffffff; line-height:28px;">T</td>
<td style="padding-left:10px; padding-right:10px; font-family:'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', Arial, sans-serif; font-size:18px; font-weight:600; color:#242424;">Microsoft Teams</td>
</tr></tbody></table></td></tr>
  <tr><td style="padding:28px 32px 4px 32px;">
    <div style="font-size:20px; font-weight:600; color:#242424; line-height:28px;">Workplace Health &amp; Safety Policy Briefing started 5 minutes ago</div>
    <div style="font-size:14px; color:#424242; line-height:20px; padding-top:8px;">Your attendance hasn't been recorded yet. Join now so the organizer can mark you as present.</div>
  </td></tr>
  <tr><td style="padding:16px 32px 4px 32px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #e1dfdd; border-radius:4px;">
      <tbody><tr><td width="4" style="width:4px; background:#5B5FC7;">&nbsp;</td>
      <td style="padding:12px 16px;">
        <div style="font-size:14px; font-weight:600; color:#242424; line-height:20px;">Workplace Health &amp; Safety Policy Briefing</div>
        <div style="font-size:12px; color:#616161; line-height:18px; padding-top:2px;">Today, <span translate="no">Dec 04, 2026</span> · Microsoft Teams meeting</div>
      </td></tr>
    </tbody></table>
  </td></tr>
  <tr><td style="padding:20px 32px 28px 32px;">
    <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tbody><tr>
      <td style="background:#5B5FC7; border-radius:4px;"><a href="#caniphish-phishing-website" rel="noreferrer noopener" style="display:inline-block; padding:9px 22px; font-family:'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', Arial, sans-serif; font-size:14px; font-weight:600; color:#ffffff; text-decoration:none;">Join now</a></td>
    </tr></tbody></table>
  </td></tr>
  <tr><td style="padding:20px 32px 24px 32px; background:#faf9f8; border-top:1px solid #edebe9; border-radius:0 0 4px 4px; font-size:12px; color:#605e5c; line-height:18px;">
    You're receiving this email because you're a participant in this meeting.<br>
    This email was sent from an unmonitored mailbox. Update your email preferences in Teams: Settings &gt; Notifications.<br><br>
    <a href="#caniphish-phishing-website" rel="noreferrer noopener" style="color:#605e5c; text-decoration:underline;">Privacy Statement</a><br><br>
    Microsoft Corporation, One Microsoft Way, Redmond, WA 98052 USA<br><br>
    <img src="https://d1yynrqd2fp86j.cloudfront.net/EmailTemplates/Common/images/microsoft-365-logo.png" width="99" height="21" alt="Microsoft" style="display:block; border:0; width:99px; height:21px;">
  </td></tr>
</tbody></table>
</td></tr></tbody></table>`
    },
    "tpl-teams-whs-mandatory": {
        cleanHtml: `<html lang="en"><head><meta http-equiv="Content-Security-Policy" content="script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'">


<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title></title>
</head>
<body style="margin:0; padding:0; background:#ffffff;">
<div style="font-family:Aptos, Calibri, Helvetica, Arial, sans-serif; font-size:12pt; color:#000000; line-height:1.35; padding:16px;">
<p style="margin:0 0 12pt 0;">Hi everyone,</p>
<p style="margin:0 0 12pt 0;">All staff are required to attend a short briefing on the updated Workplace Health and Safety Policy (version 3.2), which takes effect this month.</p>
<p style="margin:0 0 12pt 0;">Today's session starts at <span translate="no">6:00 AM</span> and runs for 30 minutes. During the briefing you'll be asked to download your own copy of the policy from the meeting chat, so we can mark you off as having received it. Attendance and acknowledgements are recorded, as this is a compliance requirement this year.</p>
<p style="margin:0 0 12pt 0;">Please join from your computer if you can.</p>
<p style="margin:0 0 12pt 0;">Kind regards,<br>Workplace Health &amp; Safety</p>
<div style="width:100%;"><span style="white-space:nowrap; color:#5F5F5F; opacity:.36;">________________________________________________________________________________</span></div>
<div lang="en" style="color:#252424; font-family:'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', Arial, sans-serif;">
  <div style="margin-top:24px; margin-bottom:20px;"><span style="font-size:24px; color:#252424;">Microsoft Teams</span> <a href="{{.URL}}" rel="noreferrer noopener" style="font-size:14px; text-decoration:underline; color:#5B5FC7;">Need help?</a></div>
  <div style="margin-bottom:6px;"><a href="{{.URL}}" rel="noreferrer noopener" style="font-size:20px; font-weight:600; text-decoration:underline; color:#5B5FC7;">Join the meeting now</a></div>
  <div style="margin-bottom:6px; margin-top:20px;"><span style="font-size:14px; color:#616161;">Meeting ID: </span><span style="font-size:14px; color:#252424;">241 907 365 018 4</span></div>
  <div style="margin-bottom:24px;"><span style="font-size:14px; color:#616161;">Passcode: </span><span style="font-size:14px; color:#252424;">Wm4Ty9Lc</span></div>
  <div style="margin-bottom:24px; max-width:532px;"><hr style="border:0; background:#D1D1D1; height:1px;"></div>
  <div><span style="font-size:14px; color:#616161;">For organizers: </span><a href="{{.URL}}" rel="noreferrer noopener" style="font-size:14px; text-decoration:underline; color:#5B5FC7;">Meeting options</a></div>
</div>
<div style="width:100%;"><span style="white-space:nowrap; color:#5F5F5F; opacity:.36;">________________________________________________________________________________</span></div>
</div>


<style>a { cursor: pointer; }</style></body></html>`,
        fromName: "Microsoft Teams",
        fromEmail: "noreply@email.teams.microsoft.com",
        subject: "Mandatory: Workplace Health & Safety Policy Briefing (attendance recorded)",
        previewText: "Attendance is recorded. Join the mandatory briefing on the updated WHS policy.",
        avatarColor: "#5B5FC7",
        body: `<div style="font-family:Aptos, Calibri, Helvetica, Arial, sans-serif; font-size:12pt; color:#000000; line-height:1.35; padding:16px;">
<p style="margin:0 0 12pt 0;">Hi everyone,</p>
<p style="margin:0 0 12pt 0;">All staff are required to attend a short briefing on the updated Workplace Health and Safety Policy (version 3.2), which takes effect this month.</p>
<p style="margin:0 0 12pt 0;">Today's session starts at <span translate="no">6:00 AM</span> and runs for 30 minutes. During the briefing you'll be asked to download your own copy of the policy from the meeting chat, so we can mark you off as having received it. Attendance and acknowledgements are recorded, as this is a compliance requirement this year.</p>
<p style="margin:0 0 12pt 0;">Please join from your computer if you can.</p>
<p style="margin:0 0 12pt 0;">Kind regards,<br>Workplace Health &amp; Safety</p>
<div style="width:100%;"><span style="white-space:nowrap; color:#5F5F5F; opacity:.36;">________________________________________________________________________________</span></div>
<div lang="en" style="color:#252424; font-family:'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', Arial, sans-serif;">
  <div style="margin-top:24px; margin-bottom:20px;"><span style="font-size:24px; color:#252424;">Microsoft Teams</span> <a href="#caniphish-phishing-website" rel="noreferrer noopener" style="font-size:14px; text-decoration:underline; color:#5B5FC7;">Need help?</a></div>
  <div style="margin-bottom:6px;"><a href="#caniphish-phishing-website" rel="noreferrer noopener" style="font-size:20px; font-weight:600; text-decoration:underline; color:#5B5FC7;">Join the meeting now</a></div>
  <div style="margin-bottom:6px; margin-top:20px;"><span style="font-size:14px; color:#616161;">Meeting ID: </span><span style="font-size:14px; color:#252424;">241 907 365 018 4</span></div>
  <div style="margin-bottom:24px;"><span style="font-size:14px; color:#616161;">Passcode: </span><span style="font-size:14px; color:#252424;">Wm4Ty9Lc</span></div>
  <div style="margin-bottom:24px; max-width:532px;"><hr style="border:0; background:#D1D1D1; height:1px;"></div>
  <div><span style="font-size:14px; color:#616161;">For organizers: </span><a href="#caniphish-phishing-website" rel="noreferrer noopener" style="font-size:14px; text-decoration:underline; color:#5B5FC7;">Meeting options</a></div>
</div>
<div style="width:100%;"><span style="white-space:nowrap; color:#5F5F5F; opacity:.36;">________________________________________________________________________________</span></div>
</div>`
    },
    "tpl-gmeet-planning": {
        cleanHtml: `<html lang="en"><head><meta http-equiv="Content-Security-Policy" content="script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'">


<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title></title>
</head>
<body style="margin:0; padding:0; background:#ffffff;">
<div dir="ltr" style="font-family:Arial, Helvetica, sans-serif; font-size:small; color:#222222; padding:16px;">
<div>Hi <span translate="no">[FirstName]</span>,</div><div><br></div>
<div>Thanks for getting back to me. Easiest is a quick call now. I'm stuck in back-to-back meetings, so I've asked our finance lead to walk you through the doc. They're on the Meet already:</div><div><br></div>
<div>Join with Google Meet: <a href="{{.URL}}" rel="noreferrer noopener" style="color:#1155cc;">meet.google.com/rtk-pmfw-hza</a></div><div><br></div>
<div>Should only take 10 minutes, and then we can get the proposal over to your team before end of day.</div><div><br></div>
<div>Cheers,<br>Ethan</div><div><br></div>
<div><span style="color:#888888;">--<br>Ethan Brooks<br>Account Director | Ashgrove Advisory</span></div>
<br><div class="gmail_quote"><div dir="ltr" class="gmail_attr">On <span translate="no">Dec 04, 2026</span>, <span translate="no">[FirstName]</span> &lt;<span translate="no">[Email]</span>&gt; wrote:<br></div>
<blockquote class="gmail_quote" style="margin:0px 0px 0px 0.8ex; border-left:1px solid rgb(204,204,204); padding-left:1ex;">
<div dir="ltr">Hi Ethan,<div><br></div><div>Happy to look at the quarterly planning figures for <span translate="no">[Company Name]</span> today. Can you send the latest version through?</div><div><br></div><div>Thanks,</div><div><span translate="no">[FirstName]</span></div></div>
</blockquote></div>
</div>


<style>a { cursor: pointer; }</style></body></html>`,
        fromName: "Ethan Brooks",
        fromEmail: "ethan.brooks@ashgroveadvisory.com",
        subject: "RE: Contoso Corp quarterly planning: 10 minutes now?",
        previewText: "Easiest is a quick call now — our finance lead is on the Meet already.",
        avatarColor: "#00897B",
        body: `<div dir="ltr" style="font-family:Arial, Helvetica, sans-serif; font-size:small; color:#222222; padding:16px;">
<div>Hi <span translate="no">John</span>,</div><div><br></div>
<div>Thanks for getting back to me. Easiest is a quick call now. I'm stuck in back-to-back meetings, so I've asked our finance lead to walk you through the doc. They're on the Meet already:</div><div><br></div>
<div>Join with Google Meet: <a href="#caniphish-phishing-website" rel="noreferrer noopener" style="color:#1155cc;">meet.google.com/rtk-pmfw-hza</a></div><div><br></div>
<div>Should only take 10 minutes, and then we can get the proposal over to your team before end of day.</div><div><br></div>
<div>Cheers,<br>Ethan</div><div><br></div>
<div><span style="color:#888888;">--<br>Ethan Brooks<br>Account Director | Ashgrove Advisory</span></div>
<br><div class="gmail_quote"><div dir="ltr" class="gmail_attr">On <span translate="no">Dec 04, 2026</span>, <span translate="no">John</span> &lt;<span translate="no">john[.]doe@mybusiness[.]com</span>&gt; wrote:<br></div>
<blockquote class="gmail_quote" style="margin:0px 0px 0px 0.8ex; border-left:1px solid rgb(204,204,204); padding-left:1ex;">
<div dir="ltr">Hi Ethan,<div><br></div><div>Happy to look at the quarterly planning figures for <span translate="no">Contoso Corp</span> today. Can you send the latest version through?</div><div><br></div><div>Thanks,</div><div><span translate="no">John</span></div></div>
</blockquote></div>
</div>`
    },
    "tpl-gcal-planning": {
        cleanHtml: `<html><head><meta http-equiv="Content-Security-Policy" content="script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'"><meta http-equiv="Content-Type" content="text/html; charset=utf-8">
<title></title>
<!--[if !mso]><meta http-equiv="X-UA-Compatible" content="IE=edge"><![endif]--><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light dark"><meta name="supported-color-schemes" content="light dark">
<style type="text/css">body, html {
        font-family: Roboto, Helvetica, Arial, sans-serif;
      }

      body {
        margin: 0;
        padding: 0;
        -webkit-font-smoothing: antialiased;
        -webkit-text-size-adjust: 100%;
        -ms-text-size-adjust: 100%;
      }

      #outlook a {
        padding: 0;
      }

      .ReadMsgBody {
        width: 100%;
      }

      .ExternalClass {
        width: 100%;
      }

      .ExternalClass * {
        line-height: 100%;
      }

      table,
      td {
        mso-table-lspace: 0pt;
        mso-table-rspace: 0pt;
      }

      img {
        border: 0;
        height: auto;
        line-height: 100%;
        outline: none;
        text-decoration: none;
        -ms-interpolation-mode: bicubic;
      }

      p {
        display: block;
        margin: 13px 0;
      }
</style>
<!--[if !mso]><!-->
<style type="text/css">@media only screen and (max-width:580px) {
        @-ms-viewport {
          width: 320px;
        }

        @viewport {
          width: 320px;
        }
      }
</style>
<!--<![endif]--><!--[if mso]>
          <xml>
          <o:OfficeDocumentSettings>
            <o:AllowPNG/>
            <o:PixelsPerInch>96</o:PixelsPerInch>
          </o:OfficeDocumentSettings>
          </xml>
          <![endif]--><!--[if lte mso 11]>
          <style>
            .outlook-group-fix { width:100% !important; }
          </style>
    <![endif]--><!--[if !mso]><!-- -->
<style type="text/css">body, html {font-family:Roboto,Helvetica,Arial,sans-serif;}@font-face {
  font-family: 'Roboto';
  font-style: normal;
  font-weight: 400;
  src: url(//fonts.gstatic.com/s/roboto/v18/KFOmCnqEu92Fr1Mu4mxP.ttf) format('truetype');
}
@font-face {
  font-family: 'Roboto';
  font-style: normal;
  font-weight: 500;
  src: url(//fonts.gstatic.com/s/roboto/v18/KFOlCnqEu92Fr1MmEU9fBBc9.ttf) format('truetype');
}
@font-face {
  font-family: 'Roboto';
  font-style: normal;
  font-weight: 700;
  src: url(//fonts.gstatic.com/s/roboto/v18/KFOlCnqEu92Fr1MmWUlfBBc9.ttf) format('truetype');
}
@font-face {
  font-family: 'Material Icons Extended';
  font-style: normal;
  font-weight: 400;
  src: url(//fonts.gstatic.com/s/materialiconsextended/v149/kJEjBvgX7BgnkSrUwT8UnLVc38YydejYY-oE_LvM.ttf) format('truetype');
}
@font-face {
  font-family: 'Google Material Icons';
  font-style: normal;
  font-weight: 400;
  src: url(//fonts.gstatic.com/s/googlematerialicons/v129/Gw6kwdfw6UnXLJCcmafZyFRXb3BL9rvi0QZG3g.otf) format('opentype');
}

.google-material-icons {
  font-family: 'Google Material Icons';
  font-weight: normal;
  font-style: normal;
  font-size: 24px;
  line-height: 1;
  letter-spacing: normal;
  text-transform: none;
  display: inline-block;
  white-space: nowrap;
  word-wrap: normal;
  direction: ltr;
}
@font-face {
  font-family: 'Google Material Icons Filled';
  font-style: normal;
  font-weight: 400;
  src: url(//fonts.gstatic.com/s/googlematerialiconsfilled/v96/WWXFlimHYg6HKI3TavMkbKdhBmDvgach8TVpeGsuueSZJH4.otf) format('opentype');
}

.google-material-icons-filled {
  font-family: 'Google Material Icons Filled';
  font-weight: normal;
  font-style: normal;
  font-size: 24px;
  line-height: 1;
  letter-spacing: normal;
  text-transform: none;
  display: inline-block;
  white-space: nowrap;
  word-wrap: normal;
  direction: ltr;
}
@font-face {
  font-family: 'Google Sans';
  font-style: normal;
  font-weight: 400;
  src: url(//fonts.gstatic.com/s/googlesans/v14/4UaGrENHsxJlGDuGo1OIlL3Owps.ttf) format('truetype');
}
@font-face {
  font-family: 'Google Sans';
  font-style: normal;
  font-weight: 500;
  src: url(//fonts.gstatic.com/s/googlesans/v14/4UabrENHsxJlGDuGo1OIlLU94YtzCwM.ttf) format('truetype');
}
@font-face {
  font-family: 'Google Sans';
  font-style: normal;
  font-weight: 700;
  src: url(//fonts.gstatic.com/s/googlesans/v14/4UabrENHsxJlGDuGo1OIlLV154tzCwM.ttf) format('truetype');
}
</style>
<!--<![endif]-->
<style type="text/css">.body-container {
          padding-left: 16px;
          padding-right: 16px;
        }
</style>
<style type="text/css">u+.body .body-container,
        body[data-outlook-cycle] .body-container,
        #MessageViewBody .body-container {
          padding-left: 0;
          padding-right: 0;
        }
</style>
<style type="text/css">@media only screen and (min-width:580px) {
        .column-per-37 {
          width: 37% !important;
          max-width: 37%;
        }

        .column-per-63 {
          width: 63% !important;
          max-width: 63%;
        }
      }
</style>
<style type="text/css">.appointment-buttons th {
        display: block;
        clear: both;
        float: left;
        margin-top: 12px;
      }

      .appointment-buttons th a {
        float: left;
      }

      #MessageViewBody .appointment-buttons th {
       margin-top: 24px;
      }
</style>
<style type="text/css">@media only screen and (max-width:580px) {
        table.full-width-mobile {
          width: 100% !important;
        }

        td.full-width-mobile {
          width: auto !important;
        }
      }
</style>
<style type="text/css">.main-container-inner,
      .info-bar-inner {
        padding: 12px 16px !important;
      }

      .main-column-table-ltr {
        padding-right: 0 !important;
      }

      .main-column-table-rtl {
        padding-left: 0 !important;
      }

      @media only screen and (min-width:580px) {
        .main-container-inner {
          padding: 24px 32px !important;
        }

        .info-bar-inner {
          padding: 12px 32px !important;
        }

        .main-column-table-ltr {
          padding-right: 32px !important;
        }

        .main-column-table-rtl {
          padding-left: 32px !important;
        }

        .appointment-buttons th {
          display: table-cell;
          clear: none;
        }
      }

      .primary-text {
        color: #3c4043 !important;
      }

      .secondary-text,
      .phone-number a {
        color: #70757a !important;
      }

      .accent-text {
        color: #1a73e8 !important;
      }

      .accent-text-dark {
        color: #185abc !important;
      }

      .grey-button-text,
      .attachment-chip a {
        color: #5f6368 !important;
      }

      .primary-button {
        background-color: #1a73e8 !important;
      }

      .primary-button-text {
        color: #fff !important;
      }

      .underline-on-hover:hover {
        text-decoration: underline !important;
      }

      .grey-infobar-text {
        color: #202124 !important;
      }

      @media (prefers-color-scheme: dark) {
        .primary-text:not([class^="x_"]) {
          color: #e8eaed !important;
        }

        .secondary-text:not([class^="x_"]),
        .phone-number:not([class^="x_"]) a {
          color: #9aa0a6 !important;
        }

        .grey-button-text:not([class^="x_"]),
        .attachment-chip:not([class^="x_"]) a {
          color: #bdc1c6 !important;
        }

        .accent-text:not([class^="x_"]),
        .hairline-button-text:not([class^="x_"]) {
          color: #8ab4f8 !important;
        }

        .primary-button:not([class^="x_"]) {
          background-color: #8ab4f8 !important;
        }

        .primary-button-text:not([class^="x_"]) {
          color: #202124 !important;
        }
      }
</style>
<style type="text/css">@media (prefers-color-scheme: dark) {
        .cse-banner:not([class^="x_"]) {
          background-color: #3c4043 !important; /* Google Grey 800 */
        }

        .encryption-icon:not([class^="x_"]) {
          /* WARNING: This causes the whole style tag to get stripped in Gmail. */
          background-image: url('https://fonts.gstatic.com/s/i/googlematerialiconsfilled/encrypted/v3/gm_grey200-24dp/2x/gm_filled_encrypted_gm_grey200_24dp.png') !important;
        }
      }
</style>
<!--[if !mso]><!-->
<style type="text/css">.prevent-link a {
        color: inherit !important;
        text-decoration: none !important;
        font-size: inherit !important;
        font-family: inherit !important;
        font-weight: inherit !important;
        line-height: inherit !important;
      }
</style>
<!--<![endif]--><!--[if mso | IE]>
      <style>
        .main-container-inner {
          padding: 24px 32px !important;
        }

        .info-bar-inner {
          padding: 12px 32px !important;
        }

        .cse-banner .encryption-icon {
          /* We use the IE workaround instead. */
          background-image: none !important;
        }

        .cse-banner .encryption-icon .ms-fallback {
          display: block !important;
        }

        /* NB: Some MS clients ignore dark-scheme styling and apply their own, so there's nothing we can do to help there. */
        @media (prefers-color-scheme: dark) {
          .cse-banner:not([class^="x_"]) .encryption-icon .ms-fallback {
            display: none !important;
          }

          .cse-banner:not([class^="x_"]) .encryption-icon .ms-fallback-dark {
            display: block !important;
          }
        }
      </style>
    <![endif]-->

</head><body><div style="display: none; font-size: 1px; color: #fff; line-height: 1px; height: 0; max-height: 0; width: 0; max-width: 0; opacity: 0; overflow: hidden;">Join with Google Meet – You have been invited by Finance Planning to attend an event named Quarterly Planning Review on <span translate="no">Friday 4 December · 6:10am – 6:40am</span>.</div>

<table align="center" border="0" cellpadding="0" cellspacing="0" class="body-container" role="presentation" style="width:100%;">
<tbody><tr><td align="left">
<table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="width:100%;">
<tbody><tr>
<td class="main-container-inner" style="border: solid 1px #dadce0; border-radius: 8px; direction: rtl; font-size: 0; padding: 24px 32px; text-align: left; vertical-align: top;">

<div class="column-per-37 outlook-group-fix" style="font-size: 13px; text-align: left; direction: ltr; display: inline-block; vertical-align: top; width: 100%;overflow: hidden; word-wrap: break-word;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%"><tbody>
<tr><td style="font-size: 0; padding: 0; text-align: left; word-break: break-word;padding-bottom:28px;">
  <table border="0" cellpadding="0" cellspacing="0" role="presentation"><tbody><tr>
  <td align="center" class="primary-button" role="presentation" style="background-color: #1a73e8; cursor: auto; padding: 10px 25px; border: none; border-radius: 4px; margin: 0;" valign="middle"><a class="primary-button-text" href="{{.URL}}" style="display: inline-block;font-family: 'Google Sans', Roboto, sans-serif;font-size: 14px; letter-spacing: 0.25px; line-height: 20px; mso-line-height-rule: exactly; text-decoration: none; text-transform: none; white-space: normal; color: #fff;font-weight: 700;">Join with Google Meet</a></td>
  </tr></tbody></table>
</td></tr>
<tr><td style="font-size: 0; padding: 0; text-align: left; word-break: break-word;padding-bottom:24px;">
  <div style="font-family: Roboto, sans-serif;font-size: 14px; line-height: 20px; mso-line-height-rule: exactly; text-align: left;">
  <h2 class="primary-text" style="font-size: 14px;color: #3c4043; text-decoration: none;font-weight: 700;-webkit-font-smoothing: antialiased;margin: 0; padding: 0; padding-bottom: 4px;">Meeting link</h2>
  <div><a class="secondary-text underline-on-hover" href="{{.URL}}" style="display: inline-block;color: #70757a; text-decoration: none;">meet.google.com/qpr-vxkd-tzw</a></div>
  </div>
</td></tr>
</tbody></table>
</div>

<div class="column-per-63 outlook-group-fix" style="font-size: 13px; text-align: left; direction: ltr; display: inline-block; vertical-align: top; width: 100%;overflow: hidden; word-wrap: break-word;">
<table border="0" cellpadding="0" cellspacing="0" class="main-column-table-ltr" role="presentation" style="padding-right: 32px; padding-left: 0;table-layout: fixed;" width="100%"><tbody>
<tr><td style="font-size: 0; padding: 0; text-align: left; word-break: break-word;padding-bottom:24px;">
  <div class="primary-text" style="font-family: 'Google Sans', Roboto, sans-serif;font-size: 22px; line-height: 28px; font-weight: 400; color: #3c4043;">Quarterly Planning Review</div>
</td></tr>
<tr><td style="font-size: 0; padding: 0; text-align: left; word-break: break-word;padding-bottom:24px;">
  <div class="primary-text" style="font-family: Roboto, sans-serif;font-size: 14px; line-height: 20px; mso-line-height-rule: exactly; text-align: left; color: #3c4043;">
  <h2 class="primary-text" style="font-size: 14px;color: #3c4043; text-decoration: none;font-weight: 700;-webkit-font-smoothing: antialiased;margin: 0; padding: 0; padding-bottom: 4px;">When</h2>
  <span><span translate="no">Friday 4 December · 6:10am – 6:40am</span></span>
  </div>
</td></tr>
<tr><td style="font-size: 0; padding: 0; text-align: left; word-break: break-word;padding-bottom:24px;">
  <div class="primary-text" style="font-family: Roboto, sans-serif;font-size: 14px; line-height: 20px; mso-line-height-rule: exactly; text-align: left; color: #3c4043;">
  <h2 class="primary-text" style="font-size: 14px;color: #3c4043; text-decoration: none;font-weight: 700;-webkit-font-smoothing: antialiased;margin: 0; padding: 0; padding-bottom: 4px;">Guests</h2>
  <div style="padding-bottom: 4px;"><a class="primary-text underline-on-hover" href="{{.URL}}" style="display: inline-block;color: #3c4043; text-decoration: none;">Finance Planning</a><span class="secondary-text" style="color: #70757a;"> - organizer</span></div>
  <div style="padding-bottom: 4px;"><a class="primary-text underline-on-hover" href="{{.URL}}" style="display: inline-block;color: #3c4043; text-decoration: none;"><span translate="no">[Email]</span></a></div>
  <a class="accent-text underline-on-hover" href="{{.URL}}" style="display: inline-block;color: #1a73e8; text-decoration: none;font-weight: 700;">View all guest info</a>
  </div>
</td></tr>
<tr><td style="font-size: 0; padding: 0; text-align: left; word-break: break-word;padding-bottom:24px;">
  <div class="primary-text" style="font-family: Roboto, sans-serif;font-size: 14px; line-height: 20px; mso-line-height-rule: exactly; text-align: left; color: #3c4043;">Moving this up to today. Please have the planning document open: we'll go through your section together on the call.</div>
</td></tr>
<tr><td style="font-size: 0; padding: 0; text-align: left; word-break: break-word;padding-bottom:0px;">
  <div class="primary-text" style="font-family: Roboto, sans-serif;font-size: 14px; line-height: 20px; mso-line-height-rule: exactly; text-align: left; color: #3c4043;"><span style="font-weight: 700;">Reply</span><span class="secondary-text" style="color: #70757a;"> for <a class="secondary-text underline-on-hover" href="{{.URL}}" style="color: #70757a; text-decoration: none;"><span translate="no">[Email]</span></a></span></div>
</td></tr>
<tr><td style="font-size: 0; padding: 0; text-align: left; word-break: break-word;padding-bottom:16px;">
  <table border="0" cellpadding="0" cellspacing="0" role="presentation"><tbody><tr>
  <td align="center" style="padding: 6px 12px 6px 0; white-space: nowrap;"><a class="grey-button-text" href="{{.URL}}" style="font-family: 'Google Sans', Roboto, sans-serif;color: #5f6368; font-size: 14px; text-decoration: none;">Yes</a></td>
  <td align="center" style="padding: 6px 12px; white-space: nowrap;"><a class="grey-button-text" href="{{.URL}}" style="font-family: 'Google Sans', Roboto, sans-serif;color: #5f6368; font-size: 14px; text-decoration: none;">No</a></td>
  <td align="center" style="padding: 6px 12px; white-space: nowrap;"><a class="grey-button-text" href="{{.URL}}" style="font-family: 'Google Sans', Roboto, sans-serif;color: #5f6368; font-size: 14px; text-decoration: none;">Maybe</a></td>
  </tr></tbody></table>
</td></tr>
<tr><td style="font-size: 0; padding: 0;">
  <table border="0" cellpadding="0" cellspacing="0" role="presentation" style="border: solid 1px #dadce0; border-radius: 16px; border-collapse: separate;font-family: 'Google Sans', Roboto, sans-serif;"><tbody><tr>
  <td align="center" style="padding: 6px 12px 6px 16px; white-space: nowrap;"><a class="grey-button-text" href="{{.URL}}" style="font-family: 'Google Sans', Roboto, sans-serif;color: #5f6368; font-size: 14px; text-decoration: none;">More options</a></td>
  </tr></tbody></table>
</td></tr>
</tbody></table>
</div>

</td></tr></tbody></table>
</td></tr></tbody></table>

<table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="width:100%;"><tbody><tr>
<td align="left" style="font-size: 0; padding: 4px 12px; text-align: left; word-break: break-word;">
<div class="secondary-text" style="color: #70757a; text-decoration: none;font-family: Roboto, sans-serif;font-size: 12px; line-height: 16px; mso-line-height-rule: exactly; text-align: left;">
<p>Invitation from <a class="accent-text underline-on-hover" href="{{.URL}}" style="font-family: Roboto, sans-serif;font-size: 12px; line-height: 16px;color: #1a73e8; text-decoration: none;">Google Calendar</a></p>
<p>You are receiving this email because you are an attendee of the event. To stop receiving future updates for this event, decline this event.</p>
<p>Forwarding this invitation could allow any recipient to send a response to the organizer, be added to the guest list, invite others regardless of their own invitation status or modify your RSVP. <a class="accent-text underline-on-hover" href="{{.URL}}" style="font-family: Roboto, sans-serif;font-size: 12px; line-height: 16px;color: #1a73e8; text-decoration: none;">Learn more</a></p>
</div>
</td></tr></tbody></table>
<style>a { cursor: pointer; }</style></body></html>`,
        fromName: "Finance Planning",
        fromEmail: "calendar-notification@google.com",
        subject: "Invitation: Quarterly Planning Review @ Fri 4 Dec · 6:10am – 6:40am",
        previewText: "You have been invited to Quarterly Planning Review. Join with Google Meet.",
        avatarColor: "#1a73e8",
        body: `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f5f5f5;">
<tbody><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%; max-width:600px; background:#ffffff; border:1px solid #dadce0; border-radius:8px; font-family:'Google Sans', Roboto, Arial, 'Helvetica Neue', sans-serif; color:#3c4043;">
  <tbody>
  <tr><td style="padding:28px 32px 8px 32px;">
    <div style="font-size:22px; line-height:28px; font-weight:400; color:#3c4043; padding-bottom:20px;">Quarterly Planning Review</div>
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 12px 0;"><tbody><tr>
      <td style="background:#1a73e8; border-radius:4px;"><a href="#caniphish-phishing-website" style="display:inline-block; padding:10px 24px; font-family:'Google Sans',Roboto,Arial,sans-serif; font-size:14px; font-weight:700; letter-spacing:0.25px; color:#ffffff; text-decoration:none;">Join with Google Meet</a></td>
    </tr></tbody></table>
    <div style="font-size:13px; line-height:20px; color:#70757a; padding-bottom:24px;">meet.google.com/qpr-vxkd-tzw</div>
    <div style="padding-bottom:20px;">
      <div style="font-size:14px; font-weight:700; color:#3c4043; padding-bottom:4px;">When</div>
      <div style="font-size:14px; line-height:20px; color:#3c4043;">Friday 4 December · 6:10am – 6:40am</div>
    </div>
    <div style="padding-bottom:20px;">
      <div style="font-size:14px; font-weight:700; color:#3c4043; padding-bottom:4px;">Guests</div>
      <div style="font-size:14px; line-height:22px; color:#3c4043;">
        <div><a href="#caniphish-phishing-website" style="color:#3c4043; text-decoration:none;">Finance Planning</a> <span style="color:#70757a;">- organizer</span></div>
        <div><a href="#caniphish-phishing-website" style="color:#3c4043; text-decoration:none;">john.doe@mybusiness.com</a></div>
        <div style="padding-top:2px;"><a href="#caniphish-phishing-website" style="color:#1a73e8; text-decoration:none; font-weight:700;">View all guest info</a></div>
      </div>
    </div>
    <div style="padding-bottom:24px;">
      <div style="font-size:14px; line-height:20px; color:#3c4043;">Moving this up to today. Please have the planning document open: we'll go through your section together on the call.</div>
    </div>
    <div style="border-top:1px solid #e0e0e0; padding-top:16px; padding-bottom:4px;">
      <div style="font-size:14px; color:#3c4043; padding-bottom:10px;">Going? <span style="color:#70757a;">(john.doe@mybusiness.com)</span></div>
      <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tbody><tr>
        <td style="border:1px solid #dadce0; border-radius:4px; padding:7px 18px;"><a href="#caniphish-phishing-website" style="font-family:'Google Sans',Roboto,Arial,sans-serif; font-size:14px; color:#1a73e8; text-decoration:none; font-weight:700;">Yes</a></td>
        <td style="width:8px;"></td>
        <td style="border:1px solid #dadce0; border-radius:4px; padding:7px 18px;"><a href="#caniphish-phishing-website" style="font-family:'Google Sans',Roboto,Arial,sans-serif; font-size:14px; color:#5f6368; text-decoration:none;">No</a></td>
        <td style="width:8px;"></td>
        <td style="border:1px solid #dadce0; border-radius:4px; padding:7px 18px;"><a href="#caniphish-phishing-website" style="font-family:'Google Sans',Roboto,Arial,sans-serif; font-size:14px; color:#5f6368; text-decoration:none;">Maybe</a></td>
      </tr></tbody></table>
    </div>
  </td></tr>
  <tr><td style="padding:16px 32px 24px 32px; border-top:1px solid #e0e0e0;">
    <div style="font-size:11px; line-height:16px; color:#70757a;">Invitation from <a href="#caniphish-phishing-website" style="color:#70757a; text-decoration:underline;">Google Calendar</a>. You are receiving this email because you are an attendee of the event.</div>
  </td></tr>
  </tbody>
</table>
</td></tr></tbody></table>`
    },
    "tpl-zoom-workplace-update": {
        cleanHtml: `<html lang="en"><head><meta http-equiv="Content-Security-Policy" content="script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'">


<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title></title>
</head>
<body style="margin:0; padding:0; background:#f3f4f6;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f3f4f6;">
<tbody><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%; max-width:600px; background:#ffffff; font-family:'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', Arial, sans-serif;">
  <tbody><tr><td style="background:#1f2937; padding:16px 28px; font-size:15px; font-weight:600; color:#ffffff;"><span translate="no">[Company Name]</span> IT <span style="font-weight:400; color:#cbd5e1;">&nbsp;|&nbsp; Service notice</span></td></tr>
  <tr><td style="padding:28px 28px 8px 28px; font-size:14px; line-height:21px; color:#1f2937;">
    <p style="margin:0 0 14px 0;">Hi <span translate="no">[FirstName]</span>,</p>
    <p style="margin:0 0 14px 0;">A security update for Zoom Workplace is rolling out across <span translate="no">[Company Name]</span> today. While it installs, the desktop app may fail to open meetings or ask you to sign in again.</p>
    <p style="margin:0 0 18px 0;">To avoid delays, your next meeting has been set up so you can join it from your browser instead:</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #e5e7eb; border-radius:6px;">
      <tbody><tr><td style="padding:16px 18px;">
        <div style="font-size:15px; font-weight:600; color:#111827;">Quarterly Planning Review</div>
        <div style="font-size:13px; color:#6b7280; padding:2px 0 14px 0;">Today at <span translate="no">6:10 AM</span> · Zoom meeting</div>
        <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tbody><tr><td style="background:#0B5CFF; border-radius:8px;"><a href="{{.URL}}" rel="noreferrer noopener" style="display:inline-block; padding:10px 20px; font-family:'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', Arial, sans-serif; font-size:14px; font-weight:600; color:#ffffff; text-decoration:none;">Join from your browser</a></td></tr></tbody></table>
      </td></tr>
    </tbody></table>
    <p style="margin:18px 0 14px 0;">No download is needed. The desktop app will work as normal again once the update finishes.</p>
    <p style="margin:0 0 20px 0;">Thanks,<br>Desktop Support<br><span translate="no">[Company Name]</span> IT</p>
  </td></tr>
  <tr><td style="padding:14px 28px; border-top:1px solid #e5e7eb; font-size:11px; line-height:16px; color:#9ca3af;">This is an automated message from Desktop Support. Please don't reply to this email.</td></tr>
</tbody></table>
</td></tr></tbody></table>


<style>a { cursor: pointer; }</style></body></html>`,
        fromName: "Zoom",
        fromEmail: "no-reply@zoom.us",
        subject: "Action needed before your next meeting: Zoom Workplace update",
        previewText: "An update is required before you can join your next meeting.",
        avatarColor: "#0B5CFF",
        body: `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f3f4f6;">
<tbody><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%; max-width:600px; background:#ffffff; font-family:'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', Arial, sans-serif;">
  <tbody><tr><td style="background:#1f2937; padding:16px 28px; font-size:15px; font-weight:600; color:#ffffff;"><span translate="no">Contoso Corp</span> IT <span style="font-weight:400; color:#cbd5e1;">&nbsp;|&nbsp; Service notice</span></td></tr>
  <tr><td style="padding:28px 28px 8px 28px; font-size:14px; line-height:21px; color:#1f2937;">
    <p style="margin:0 0 14px 0;">Hi <span translate="no">John</span>,</p>
    <p style="margin:0 0 14px 0;">A security update for Zoom Workplace is rolling out across <span translate="no">Contoso Corp</span> today. While it installs, the desktop app may fail to open meetings or ask you to sign in again.</p>
    <p style="margin:0 0 18px 0;">To avoid delays, your next meeting has been set up so you can join it from your browser instead:</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #e5e7eb; border-radius:6px;">
      <tbody><tr><td style="padding:16px 18px;">
        <div style="font-size:15px; font-weight:600; color:#111827;">Quarterly Planning Review</div>
        <div style="font-size:13px; color:#6b7280; padding:2px 0 14px 0;">Today at <span translate="no">6:10 AM</span> · Zoom meeting</div>
        <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tbody><tr><td style="background:#0B5CFF; border-radius:8px;"><a href="#caniphish-phishing-website" rel="noreferrer noopener" style="display:inline-block; padding:10px 20px; font-family:'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', Arial, sans-serif; font-size:14px; font-weight:600; color:#ffffff; text-decoration:none;">Join from your browser</a></td></tr></tbody></table>
      </td></tr>
    </tbody></table>
    <p style="margin:18px 0 14px 0;">No download is needed. The desktop app will work as normal again once the update finishes.</p>
    <p style="margin:0 0 20px 0;">Thanks,<br>Desktop Support<br><span translate="no">Contoso Corp</span> IT</p>
  </td></tr>
  <tr><td style="padding:14px 28px; border-top:1px solid #e5e7eb; font-size:11px; line-height:16px; color:#9ca3af;">This is an automated message from Desktop Support. Please don't reply to this email.</td></tr>
</tbody></table>
</td></tr></tbody></table>`
    },
    "tpl-zoom-planning-link": {
        cleanHtml: `<html lang="en"><head><meta http-equiv="Content-Security-Policy" content="script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'">


<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title></title>
</head>
<body style="margin:0; padding:0; background:#ffffff;">
<div style="font-family:Aptos, Calibri, Helvetica, Arial, sans-serif; font-size:12pt; color:#000000; line-height:1.35; padding:16px;">
<p style="margin:0 0 12pt 0;">Hi <span translate="no">[FirstName]</span>,</p>
<p style="margin:0 0 12pt 0;">Before we confirm next quarter's orders with <span translate="no">[Company Name]</span>, our planning lead would like 20 minutes today to go through the quarterly planning document with you. They'll share it on the call. It should only take a few minutes to review.</p>
<p style="margin:0 0 12pt 0;">Zoom details are below. If the time doesn't suit, just join when you can and we'll fit you in.</p>
<p style="margin:0 0 12pt 0;">Kind regards,</p>
<p style="margin:0 0 12pt 0;">Hana Mori<br>Procurement Coordinator | Yamabiko</p>
<div style="font-family:Aptos, Calibri, Helvetica, Arial, sans-serif; font-size:12pt; color:#000000; line-height:1.35; padding-top:6pt;">
<span translate="no">Yamabiko Procurement</span> is inviting you to a scheduled Zoom meeting.<br><br>
Topic: Quarterly Planning Review<br>
Time: <span translate="no">Dec 04, 2026</span> <span translate="no">6:15 AM</span><br><br>
Join Zoom Meeting<br>
<a href="{{.URL}}" rel="noreferrer noopener" style="color:#0563C1; text-decoration:underline;">https://us06web.zoom.us/j/84719265304?pwd=bXNkR3VhT0xqWkFQd2lYc1hrOGZ5dz09.1</a><br><br>
Meeting ID: 847 1926 5304<br>
Passcode: 615803<br><br>
---<br><br>
Join instructions<br>
<a href="{{.URL}}" rel="noreferrer noopener" style="color:#0563C1; text-decoration:underline;">https://us06web.zoom.us/meetings/84719265304/invitations?signature=Qm9vZnR6eGNrV1lzN0lQ</a>
</div>
</div>


<style>a { cursor: pointer; }</style></body></html>`,
        fromName: "Zoom",
        fromEmail: "no-reply@zoom.us",
        subject: "Zoom link for today: Quarterly Planning Review",
        previewText: "Here is your Zoom link for today's Quarterly Planning Review.",
        avatarColor: "#0B5CFF",
        body: `<div style="font-family:Aptos, Calibri, Helvetica, Arial, sans-serif; font-size:12pt; color:#000000; line-height:1.35; padding:16px;">
<p style="margin:0 0 12pt 0;">Hi <span translate="no">John</span>,</p>
<p style="margin:0 0 12pt 0;">Before we confirm next quarter's orders with <span translate="no">Contoso Corp</span>, our planning lead would like 20 minutes today to go through the quarterly planning document with you. They'll share it on the call. It should only take a few minutes to review.</p>
<p style="margin:0 0 12pt 0;">Zoom details are below. If the time doesn't suit, just join when you can and we'll fit you in.</p>
<p style="margin:0 0 12pt 0;">Kind regards,</p>
<p style="margin:0 0 12pt 0;">Hana Mori<br>Procurement Coordinator | Yamabiko</p>
<div style="font-family:Aptos, Calibri, Helvetica, Arial, sans-serif; font-size:12pt; color:#000000; line-height:1.35; padding-top:6pt;">
<span translate="no">Yamabiko Procurement</span> is inviting you to a scheduled Zoom meeting.<br><br>
Topic: Quarterly Planning Review<br>
Time: <span translate="no">Dec 04, 2026</span> <span translate="no">6:15 AM</span><br><br>
Join Zoom Meeting<br>
<a href="#caniphish-phishing-website" rel="noreferrer noopener" style="color:#0563C1; text-decoration:underline;">https://us06web.zoom.us/j/84719265304?pwd=bXNkR3VhT0xqWkFQd2lYc1hrOGZ5dz09.1</a><br><br>
Meeting ID: 847 1926 5304<br>
Passcode: 615803<br><br>
---<br><br>
Join instructions<br>
<a href="#caniphish-phishing-website" rel="noreferrer noopener" style="color:#0563C1; text-decoration:underline;">https://us06web.zoom.us/meetings/84719265304/invitations?signature=Qm9vZnR6eGNrV1lzN0lQ</a>
</div>
</div>`
    },
    "tpl-teams-planning-waiting": {
        cleanHtml: `<html lang="en"><head><meta http-equiv="Content-Security-Policy" content="script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'">


<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title></title>
</head>
<body style="margin:0; padding:0; background:#f5f5f5;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f5f5f5;">
<tbody><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%; max-width:600px; background:#ffffff; border:1px solid #e1dfdd; border-radius:4px; font-family:'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', Arial, sans-serif;">
  <tbody><tr><td style="padding:20px 32px; border-bottom:1px solid #edebe9;"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tbody><tr>
<td width="28" height="28" style="width:28px; height:28px; background:#5B5FC7; border-radius:6px; text-align:center; vertical-align:middle; font-family:'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', Arial, sans-serif; font-size:17px; font-weight:700; color:#ffffff; line-height:28px;">T</td>
<td style="padding-left:10px; padding-right:10px; font-family:'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', Arial, sans-serif; font-size:18px; font-weight:600; color:#242424;">Microsoft Teams</td>
</tr></tbody></table></td></tr>
  <tr><td style="padding:28px 32px 4px 32px;">
    <div style="font-size:20px; font-weight:600; color:#242424; line-height:28px;">Quarterly Planning Review has started</div>
    <div style="font-size:14px; color:#424242; line-height:20px; padding-top:8px;">The organizer is in the meeting and waiting for you to join.</div>
  </td></tr>
  <tr><td style="padding:16px 32px 4px 32px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #e1dfdd; border-radius:4px;">
      <tbody><tr><td width="4" style="width:4px; background:#5B5FC7;">&nbsp;</td>
      <td style="padding:12px 16px;">
        <div style="font-size:14px; font-weight:600; color:#242424; line-height:20px;">Quarterly Planning Review</div>
        <div style="font-size:12px; color:#616161; line-height:18px; padding-top:2px;">Today, <span translate="no">Dec 04, 2026</span> · Microsoft Teams meeting</div>
      </td></tr>
    </tbody></table>
  </td></tr>
  <tr><td style="padding:20px 32px 28px 32px;">
    <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tbody><tr>
      <td style="background:#5B5FC7; border-radius:4px;"><a href="{{.URL}}" rel="noreferrer noopener" style="display:inline-block; padding:9px 22px; font-family:'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', Arial, sans-serif; font-size:14px; font-weight:600; color:#ffffff; text-decoration:none;">Join now</a></td>
    </tr></tbody></table>
  </td></tr>
  <tr><td style="padding:20px 32px 24px 32px; background:#faf9f8; border-top:1px solid #edebe9; border-radius:0 0 4px 4px; font-size:12px; color:#605e5c; line-height:18px;">
    You're receiving this email because you're a participant in this meeting.<br>
    This email was sent from an unmonitored mailbox. Update your email preferences in Teams: Settings &gt; Notifications.<br><br>
    <a href="{{.URL}}" rel="noreferrer noopener" style="color:#605e5c; text-decoration:underline;">Privacy Statement</a><br><br>
    Microsoft Corporation, One Microsoft Way, Redmond, WA 98052 USA<br><br>
    <img src="gmail_graphics/email-assets/tpl-teams-planning-waiting/01-microsoft-365-logo.png" width="99" height="21" alt="Microsoft" style="display:block; border:0; width:99px; height:21px;">
  </td></tr>
</tbody></table>
</td></tr></tbody></table>


<style>a { cursor: pointer; }</style></body></html>`,
        fromName: "Microsoft Teams",
        fromEmail: "noreply@email.teams.microsoft.com",
        subject: "The organizer is waiting for you to join Quarterly Planning Review",
        previewText: "The organizer is waiting. Join Quarterly Planning Review now.",
        avatarColor: "#5B5FC7",
        body: `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f5f5f5;">
<tbody><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%; max-width:600px; background:#ffffff; border:1px solid #e1dfdd; border-radius:4px; font-family:'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', Arial, sans-serif;">
  <tbody><tr><td style="padding:20px 32px; border-bottom:1px solid #edebe9;"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tbody><tr>
<td width="28" height="28" style="width:28px; height:28px; background:#5B5FC7; border-radius:6px; text-align:center; vertical-align:middle; font-family:'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', Arial, sans-serif; font-size:17px; font-weight:700; color:#ffffff; line-height:28px;">T</td>
<td style="padding-left:10px; padding-right:10px; font-family:'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', Arial, sans-serif; font-size:18px; font-weight:600; color:#242424;">Microsoft Teams</td>
</tr></tbody></table></td></tr>
  <tr><td style="padding:28px 32px 4px 32px;">
    <div style="font-size:20px; font-weight:600; color:#242424; line-height:28px;">Quarterly Planning Review has started</div>
    <div style="font-size:14px; color:#424242; line-height:20px; padding-top:8px;">The organizer is in the meeting and waiting for you to join.</div>
  </td></tr>
  <tr><td style="padding:16px 32px 4px 32px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #e1dfdd; border-radius:4px;">
      <tbody><tr><td width="4" style="width:4px; background:#5B5FC7;">&nbsp;</td>
      <td style="padding:12px 16px;">
        <div style="font-size:14px; font-weight:600; color:#242424; line-height:20px;">Quarterly Planning Review</div>
        <div style="font-size:12px; color:#616161; line-height:18px; padding-top:2px;">Today, <span translate="no">Dec 04, 2026</span> · Microsoft Teams meeting</div>
      </td></tr>
    </tbody></table>
  </td></tr>
  <tr><td style="padding:20px 32px 28px 32px;">
    <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tbody><tr>
      <td style="background:#5B5FC7; border-radius:4px;"><a href="#caniphish-phishing-website" rel="noreferrer noopener" style="display:inline-block; padding:9px 22px; font-family:'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', Arial, sans-serif; font-size:14px; font-weight:600; color:#ffffff; text-decoration:none;">Join now</a></td>
    </tr></tbody></table>
  </td></tr>
  <tr><td style="padding:20px 32px 24px 32px; background:#faf9f8; border-top:1px solid #edebe9; border-radius:0 0 4px 4px; font-size:12px; color:#605e5c; line-height:18px;">
    You're receiving this email because you're a participant in this meeting.<br>
    This email was sent from an unmonitored mailbox. Update your email preferences in Teams: Settings &gt; Notifications.<br><br>
    <a href="#caniphish-phishing-website" rel="noreferrer noopener" style="color:#605e5c; text-decoration:underline;">Privacy Statement</a><br><br>
    Microsoft Corporation, One Microsoft Way, Redmond, WA 98052 USA<br><br>
    <img src="https://d1yynrqd2fp86j.cloudfront.net/EmailTemplates/Common/images/microsoft-365-logo.png" width="99" height="21" alt="Microsoft" style="display:block; border:0; width:99px; height:21px;">
  </td></tr>
</tbody></table>
</td></tr></tbody></table>`
    },
    "tpl-teams-planning-moved": {
        cleanHtml: `<html lang="en"><head><meta http-equiv="Content-Security-Policy" content="script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'">


<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title></title>
</head>
<body style="margin:0; padding:0; background:#ffffff;">
<div style="font-family:Aptos, Calibri, Helvetica, Arial, sans-serif; font-size:12pt; color:#000000; line-height:1.35; padding:16px;">
<p style="margin:0 0 12pt 0;">Hi <span translate="no">[FirstName]</span>,</p>
<p style="margin:0 0 12pt 0;">We've moved your Quarterly Planning Review up to today so we can lock the numbers in before the leadership meeting. It's a short one: 30 minutes, starting at <span translate="no">6:15 AM</span>.</p>
<p style="margin:0 0 12pt 0;">Our finance lead will walk you through the planning document on the call. There's one section we need you to look over before we wrap up, so please have your work account handy.</p>
<p style="margin:0 0 12pt 0;">Thanks,<br>Finance Planning</p>
<div style="width:100%;"><span style="white-space:nowrap; color:#5F5F5F; opacity:.36;">________________________________________________________________________________</span></div>
<div lang="en" style="color:#252424; font-family:'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', Arial, sans-serif;">
  <div style="margin-top:24px; margin-bottom:20px;"><span style="font-size:24px; color:#252424;">Microsoft Teams</span> <a href="{{.URL}}" rel="noreferrer noopener" style="font-size:14px; text-decoration:underline; color:#5B5FC7;">Need help?</a></div>
  <div style="margin-bottom:6px;"><a href="{{.URL}}" rel="noreferrer noopener" style="font-size:20px; font-weight:600; text-decoration:underline; color:#5B5FC7;">Join the meeting now</a></div>
  <div style="margin-bottom:6px; margin-top:20px;"><span style="font-size:14px; color:#616161;">Meeting ID: </span><span style="font-size:14px; color:#252424;">263 418 970 552 1</span></div>
  <div style="margin-bottom:24px;"><span style="font-size:14px; color:#616161;">Passcode: </span><span style="font-size:14px; color:#252424;">Hx7Pq2Bd</span></div>
  <div style="margin-bottom:24px; max-width:532px;"><hr style="border:0; background:#D1D1D1; height:1px;"></div>
  <div><span style="font-size:14px; color:#616161;">For organizers: </span><a href="{{.URL}}" rel="noreferrer noopener" style="font-size:14px; text-decoration:underline; color:#5B5FC7;">Meeting options</a></div>
</div>
<div style="width:100%;"><span style="white-space:nowrap; color:#5F5F5F; opacity:.36;">________________________________________________________________________________</span></div>
</div>


<style>a { cursor: pointer; }</style></body></html>`,
        fromName: "Microsoft Teams",
        fromEmail: "noreply@email.teams.microsoft.com",
        subject: "Quarterly Planning Review — moved to today",
        previewText: "The Quarterly Planning Review has been moved to today.",
        avatarColor: "#5B5FC7",
        body: `<div style="font-family:Aptos, Calibri, Helvetica, Arial, sans-serif; font-size:12pt; color:#000000; line-height:1.35; padding:16px;">
<p style="margin:0 0 12pt 0;">Hi <span translate="no">John</span>,</p>
<p style="margin:0 0 12pt 0;">We've moved your Quarterly Planning Review up to today so we can lock the numbers in before the leadership meeting. It's a short one: 30 minutes, starting at <span translate="no">6:15 AM</span>.</p>
<p style="margin:0 0 12pt 0;">Our finance lead will walk you through the planning document on the call. There's one section we need you to look over before we wrap up, so please have your work account handy.</p>
<p style="margin:0 0 12pt 0;">Thanks,<br>Finance Planning</p>
<div style="width:100%;"><span style="white-space:nowrap; color:#5F5F5F; opacity:.36;">________________________________________________________________________________</span></div>
<div lang="en" style="color:#252424; font-family:'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', Arial, sans-serif;">
  <div style="margin-top:24px; margin-bottom:20px;"><span style="font-size:24px; color:#252424;">Microsoft Teams</span> <a href="#caniphish-phishing-website" rel="noreferrer noopener" style="font-size:14px; text-decoration:underline; color:#5B5FC7;">Need help?</a></div>
  <div style="margin-bottom:6px;"><a href="#caniphish-phishing-website" rel="noreferrer noopener" style="font-size:20px; font-weight:600; text-decoration:underline; color:#5B5FC7;">Join the meeting now</a></div>
  <div style="margin-bottom:6px; margin-top:20px;"><span style="font-size:14px; color:#616161;">Meeting ID: </span><span style="font-size:14px; color:#252424;">263 418 970 552 1</span></div>
  <div style="margin-bottom:24px;"><span style="font-size:14px; color:#616161;">Passcode: </span><span style="font-size:14px; color:#252424;">Hx7Pq2Bd</span></div>
  <div style="margin-bottom:24px; max-width:532px;"><hr style="border:0; background:#D1D1D1; height:1px;"></div>
  <div><span style="font-size:14px; color:#616161;">For organizers: </span><a href="#caniphish-phishing-website" rel="noreferrer noopener" style="font-size:14px; text-decoration:underline; color:#5B5FC7;">Meeting options</a></div>
</div>
<div style="width:100%;"><span style="white-space:nowrap; color:#5F5F5F; opacity:.36;">________________________________________________________________________________</span></div>
</div>`
    },
    "tpl-openai-billing": {
        cleanHtml: `<html><head><meta http-equiv="Content-Security-Policy" content="script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'"><meta http-equiv="Content-Type" content="text/html; charset=us-ascii"><meta http-equiv="x-ua-compatible" content="ie=edge"><meta name="viewport" content="width=device-width, initial-scale=1">
<style type="text/css">


  /**
   * Avoid browser level font resizing.
   * 1. Windows Mobile
   * 2. iOS / OSX
   */
  body,
  table,
  td,
  a {
    -ms-text-size-adjust: 100%; /* 1 */
    -webkit-text-size-adjust: 100%; /* 2 */
    font-family: Colfax, Helvetica, Arial, sans-serif;
  }

  /**
   * Remove extra space added to tables and cells in Outlook.
   */
  table,
  td {
    mso-table-rspace: 0pt;
    mso-table-lspace: 0pt;
  }

  /**
   * Better fluid images in Internet Explorer.
   */
  img {
    -ms-interpolation-mode: bicubic;
  }

  /**
   * Remove blue links for iOS devices.
   */
  a[x-apple-data-detectors] {
    font-family: inherit !important;
    font-size: inherit !important;
    font-weight: inherit !important;
    line-height: inherit !important;
    color: inherit !important;
    text-decoration: none !important;
  }

  /**
   * Fix centering issues in Android 4.4.
   */
  div[style*="margin: 16px 0;"] {
    margin: 0 !important;
  }

  body {
    width: 100% !important;
    height: 100% !important;
    padding: 0 !important;
    margin: 0 !important;
  }

  /**
   * Collapse table borders to avoid space between cells.
   */
  table {
    border-collapse: collapse !important;
  }

  a {
    color: #10A37F;
  }

  img {
    height: auto;
    line-height: 100%;
    text-decoration: none;
    border: 0;
    outline: none;
  }

  h1 {
      font-size: 26px;
      line-height: 1.4;
      font-weight: 700;
      margin: 0;
  }
  h2 {
      font-size: 24px;
      line-height: 1.4;
      font-weight: 700;
      margin: 0;
  }
  p {
      margin: 0;
  }
  p + p {
      margin-top: 16px;
  }
  </style>
</head><body><div class="preheader" style="display: none; max-width: 0; max-height: 0; overflow: hidden; font-size: 1px; line-height: 1px; color: #fff; opacity: 0;"></div>
<!-- start body -->
<table border="0" cellpadding="0" cellspacing="0" width="100%"><!-- start body block -->
<tbody>
<tr>
<td align="center"><!-- [if (gte mso 9)|(IE)]>
        <table align="center" border="0" cellpadding="0" cellspacing="0" width="600">
        <tr>
        <td align="center" valign="top" width="600">
        <![endif]-->
<table border="0" cellpadding="0" cellspacing="0" width="100%" style="width: 560px; background-color: #fff;"><!-- header image -->
<tbody>
<tr>
<td valign="top" style="padding: 27px 20px 24px 15px;">
<table align="left" width="100%" border="0" cellpadding="0" cellspacing="0" style="min-width: 100%;">
<tbody>
<tr>
<td valign="top" style="padding-top: 0; padding-bottom: 0; text-align: left;"><img align="left" alt="" src="gmail_graphics/email-assets/tpl-openai-billing/01-openai-logo-email-header-1.png" width="560" height="51" style="width: 140px; max-width: 100%; padding-bottom: 0; display: inline !important; vertical-align: bottom;"></td>
</tr>
</tbody>
</table>
</td>
</tr>
<tr>
<td align="left" bgcolor="#ffffff" style="padding: 16px 24px; font-size: 16px; line-height: 24px;">
<p>Hi <span translate="no">[Company Name]</span>,</p>
<p>We charged $18,150.01 to your credit card ending in 7012 to fund your OpenAI API credit balance.&nbsp;</p>
<p>No further action is required unless you need to <a href="{{.URL}}">review</a>, <a href="{{.URL}}">download</a>, or <a href="{{.URL}}">dispute</a> the transaction.</p>
</td>
</tr>
</tbody>
</table>
<!-- [if (gte mso 9)|(IE)]>
        </td>
        </tr>
        </table>
        <![endif]--></td>
</tr>
<!-- end body block --><!-- start footer -->
<tr>
<td align="center" style="padding: 24px;"><!-- [if (gte mso 9)|(IE)]>
        <table align="center" border="0" cellpadding="0" cellspacing="0" width="600">
        <tr>
        <td align="center" valign="top" width="600">
        <![endif]-->
<table border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 560px;">
<tbody>
<tr>
<td align="left" style="padding: 4px 24px; font-size: 13px; line-height: 20px; color: #888;">
<p style="margin: 0;">You received this email because you have a paid account with OpenAI<br>Organization: <span translate="no">[Company Name]</span> (org-8Dp7oLJ918nv4HASasd0)</p>
</td>
</tr>
</tbody>
</table>
<!-- [if (gte mso 9)|(IE)]>
        </td>
        </tr>
        </table>
        <![endif]--></td>
</tr>
<!-- end footer --></tbody>
</table>
<!-- end body -->
<div class="debug-string" style="display: none; max-width: 0; max-height: 0; overflow: hidden; font-size: 1px; line-height: 1px; color: #ececf1; opacity: 0;"></div><style>a { cursor: pointer; }</style></body></html>`,
        fromName: "OpenAI",
        fromEmail: "billing@openai.com",
        subject: "OpenAI billing update: $18,150.01 charge processed",
        previewText: "We charged $18,150.01 to your card ending 7012. Review, download, or dispute.",
        avatarColor: "#10A37F",
        body: `<div class="preheader" style="display: none; max-width: 0; max-height: 0; overflow: hidden; font-size: 1px; line-height: 1px; color: #fff; opacity: 0;"></div>
<!-- start body -->
<table border="0" cellpadding="0" cellspacing="0" width="100%"><!-- start body block -->
<tbody>
<tr>
<td align="center"><!-- [if (gte mso 9)|(IE)]>
        <table align="center" border="0" cellpadding="0" cellspacing="0" width="600">
        <tr>
        <td align="center" valign="top" width="600">
        <![endif]-->
<table border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 560px; width: 100%; background-color: #fff;"><!-- header image -->
<tbody>
<tr>
<td valign="top" style="padding: 27px 20px 24px 15px;">
<table align="left" width="100%" border="0" cellpadding="0" cellspacing="0" style="min-width: 100%;">
<tbody>
<tr>
<td valign="top" style="padding-top: 0; padding-bottom: 0; text-align: left;"><img align="left" alt="" src="https://d1yynrqd2fp86j.cloudfront.net/EmailTemplates/Common/images/openai-logo-email-header-1.png" width="560" height="51" style="width: 140px; max-width: 100%; padding-bottom: 0; display: inline !important; vertical-align: bottom;"></td>
</tr>
</tbody>
</table>
</td>
</tr>
<tr>
<td align="left" bgcolor="#ffffff" style="padding: 16px 24px; font-size: 16px; line-height: 24px;">
<p>Hi <span translate="no">Contoso Corp</span>,</p>
<p>We charged $18,150.01 to your credit card ending in 7012 to fund your OpenAI API credit balance.&nbsp;</p>
<p>No further action is required unless you need to <a href="#caniphish-phishing-website">review</a>, <a href="#caniphish-phishing-website">download</a>, or <a href="#caniphish-phishing-website">dispute</a> the transaction.</p>
</td>
</tr>
</tbody>
</table>
<!-- [if (gte mso 9)|(IE)]>
        </td>
        </tr>
        </table>
        <![endif]--></td>
</tr>
<!-- end body block --><!-- start footer -->
<tr>
<td align="center" style="padding: 24px;"><!-- [if (gte mso 9)|(IE)]>
        <table align="center" border="0" cellpadding="0" cellspacing="0" width="600">
        <tr>
        <td align="center" valign="top" width="600">
        <![endif]-->
<table border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 560px;">
<tbody>
<tr>
<td align="left" style="padding: 4px 24px; font-size: 13px; line-height: 20px; color: #888;">
<p style="margin: 0;">You received this email because you have a paid account with OpenAI<br>Organization: <span translate="no">Contoso Corp</span> (org-8Dp7oLJ918nv4HASasd0)</p>
</td>
</tr>
</tbody>
</table>
<!-- [if (gte mso 9)|(IE)]>
        </td>
        </tr>
        </table>
        <![endif]--></td>
</tr>
<!-- end footer --></tbody>
</table>
<!-- end body -->
<div class="debug-string" style="display: none; max-width: 0; max-height: 0; overflow: hidden; font-size: 1px; line-height: 1px; color: #ececf1; opacity: 0;"></div>`
    },
    "tpl-claude-pro-provisioned": {
        cleanHtml: `<html><head><meta http-equiv="Content-Security-Policy" content="script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'"><meta http-equiv="Content-Type" content="text/html; charset=utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="author" content="Anthropic Email Template"><meta http-equiv="X-UA-Compatible" content="IE=edge"><meta name="format-detection" content="telephone=no, date=no, address=no, email=no"><meta name="x-apple-disable-message-reformatting"><meta name="color-scheme" content="light dark"><meta name="supported-color-schemes" content="light dark">
</head><body><p></p>
<!-- [if mso]><style>li{text-align:-webkit-match-parent;display:list-item!important;text-indent:-1em!important}a{text-decoration:none!important}</style> <xml> <o:OfficeDocumentSettings> <o:PixelsPerInch>96</o:PixelsPerInch> </o:OfficeDocumentSettings> </xml><![endif]-->
<style>*{margin:0;padding:0}:root{color-scheme:light dark;supported-color-schemes:light dark}body{width:100%;font-family:Georgia,'Times New Roman',serif;word-wrap:normal;word-spacing:normal}table{mso-table-lspace:0;mso-table-rspace:0}div[style*='margin: 16px 0']{margin:0!important}#MessageViewBody,#MessageWebViewDiv{min-width:100vw;margin:0!important;zoom:1!important;width:100%!important}a[x-apple-data-detectors]{color:inherit!important;text-decoration:none!important;font-size:inherit!important;font-family:inherit!important;font-weight:inherit!important;line-height:inherit!important}#MessageViewBody a{color:inherit!important;font-size:inherit!important;font-family:inherit!important;font-weight:inherit!important;line-height:inherit!important;text-decoration:none!important}u+.body a{color:inherit;text-decoration:none;font-size:inherit;font-weight:inherit;line-height:inherit}span.MsoHyperlink{color:inherit!important;mso-style-priority:99!important}span.MsoHyperlinkFollowed{color:inherit!important;mso-style-priority:99!important}@media only screen and (max-width:619px){.mobile-header-bg,.mobile-header-bg td,.mobile-header-bg table{background-color:#faf9f5!important}.full-width{width:100%!important}.pd0{padding:0!important}.hide{display:none!important}.expand{display:block!important;width:100%!important}.center{text-align:center!important}.left{text-align:left!important}.block,.show{display:block!important}.container{padding-left:24px!important;padding-right:24px!important}.container-header{padding:24px 0!important}.footer-apps{padding-bottom:16px!important}.footer-social{padding-top:40px!important}.app-store-left{padding-right:8px!important}.app-store-right{padding-left:8px!important}h1{font-size:28px!important;line-height:34px!important}h2{font-size:24px!important;line-height:30px!important}h3{font-size:18px!important;line-height:24px!important}.p0{padding:0!important}.maxWidthFull{max-width:570px!important}.marAuto{margin:0 auto!important}.padLR0{padding-left:0!important;padding-right:0!important}.padLR16{padding-left:16px!important;padding-right:16px!important}.padT0{padding-top:0!important}.pt-8{padding-top:8px!important}.pt-16{padding-top:16px!important}.pt-24{padding-top:24px!important}.pt-36{padding-top:36px!important}.pb-24{padding-bottom:24px!important}.mobile-only{display:block!important;max-height:none!important;overflow:visible!important}.desktop-only{display:none!important;max-height:0!important;overflow:hidden!important}}@media(prefers-color-scheme:dark){[data-ogsc] .header,.header{background-color:#262624!important}[data-ogsc] .content,.content,.light-bg-primary{background-color:#262624!important}[data-ogsc] .footer,.footer{background-color:#141414!important}h1,h2,h3,h4,p,a,ol,li{color:#fff!important}[data-ogsc] h1,[data-ogsc] h2,[data-ogsc] h3,[data-ogsc] h4,[data-ogsc] p,[data-ogsc] a,[data-ogsc] ol,[data-ogsc] li{color:#fff!important}.primaryColor{color:#262624!important}[data-ogsc] .primaryColor{color:#262624!important}.whiteFont{color:#fff!important}[data-ogsc] .whiteFont{color:#fff!important}.orange{color:#c6613f!important}[data-ogsc] .orange{color:#c6613f!important}.footerCopy{color:#b0aea5!important}[data-ogsc] .footerCopy{color:#b0aea5!important}.dark-logo{display:block!important}[data-ogsc] .dark-logo{display:block!important}.light-logo{display:none!important}[data-ogsc] .light-logo{display:none!important}.mainCta{background-color:#faf9f5!important}[data-ogsc] .mainCta{background-color:#faf9f5!important}}</style>
<!-- [if gte mso 16]><style>.keep-white{mso-style-textfill-type:gradient;mso-style-textfill-fill-gradientfill-stoplist:'0 \\#FFFFFF 0 100000\\,100000 \\#FFFFFF 0 100000';color:#000!important}</style><![endif]-->
<p><span style="color: transparent; visibility: hidden; display: none; opacity: 0; height: 0; width: 0; font-size: 0;">Add your tools. Pick your role. Run tasks in parallel.</span></p>
<div style="display: none !important; font-size: 1px; line-height: 1px; max-height: 0px; max-width: 0px; opacity: 0; overflow: hidden; mso-hide: all; font-family: 'Inter', Helvetica, Arial;">  ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­</div>
<table border="0" cellpadding="0" cellspacing="0" width="100%" style="padding: 0; mso-table-lspace: 0; mso-table-rspace: 0; margin: 0 auto !important;">
<tbody>
<tr style="margin: 0; padding: 0;">
<td align="center" valign="top" style="margin: 0; padding: 0;">
<div role="article" aria-roledescription="email" aria-label="Email from Anthropic" lang="en" dir="ltr" style="margin: 0; padding: 0;">
<table role="none" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin: 0; padding: 0; mso-table-lspace: 0; mso-table-rspace: 0;">
<tbody>
<tr style="margin: 0; padding: 0;">
<td align="center" style="margin: 0; padding: 0;"><!-- header --><!-- content -->
<table role="none" cellpadding="0" cellspacing="0" border="0" width="640" style="width: 640px; background-color: #d97757;" bgcolor="#D97757" class="full-width content">
<tbody>
<tr>
<td align="center" valign="top" class="container" style="padding: 0;"><a href="{{.URL}}" style="display: block; text-decoration: none; color: #262624; padding: 12px 36px;" rel="noopener"><!-- p -->
<p style="font-size: 15px; line-height: 21px; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; margin: 0; color: #262624; font-weight: 400; text-align: center;">This link has a 48 hour expiry - Contact <span translate="no">[Company Name]</span> IT support if you need assistance or miss the access window. →</p>
<!-- p --></a></td>
</tr>
</tbody>
</table>
<!-- content --><!-- content -->
<table role="none" cellpadding="0" cellspacing="0" border="0" width="640" style="margin: 0; padding: 0; mso-table-lspace: 0; mso-table-rspace: 0; width: 640px; background-color: #faf9f5;" bgcolor="#faf9f5" class="full-width content">
<tbody>
<tr>
<td align="center" valign="middle" bgcolor="#faf9f5" style="padding: 24px 28px; background-color: #faf9f5;"><a href="{{.URL}}" style="display: inline-block; text-decoration: none;" rel="noopener"> <img src="gmail_graphics/email-assets/tpl-claude-pro-provisioned/01-1b5e09346e9544b28df7efb34ed55efa-header-primary.png" alt="Claude" class="light-logo" width="144" style="display: block; border: 0; width: 144px; max-width: 144px; margin: 0 auto;"> <!-- [if !mso]><!--><img src="gmail_graphics/email-assets/tpl-claude-pro-provisioned/02-2b022c9fc3a648d8a101a94c9ad3c6de-claude_white-1.png" alt="Claude" class="dark-logo" width="144" style="display: none; border: 0; width: 144px; max-width: 144px; margin: 0 auto;"><!--<![endif]--> </a></td>
</tr>
<tr style="margin: 0; padding: 0;">
<td align="center" valign="top" class="container" style="margin: 0; padding: 18px 36px 36px;">
<table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin: 0px; padding: 0px; width: 100%; height: 630px;" role="presentation"><!-- h1 -->
<tbody>
<tr style="margin: 0px; padding: 0px; height: 38px;">
<td align="left" style="margin: 0; padding: 0; text-align: left;" valign="top">
<h1 style="padding: 0; margin: 0; font-size: 32px; font-family: Georgia, 'Times New Roman', serif; color: #262624; line-height: 38px; font-weight: 500;">Welcome to Claude Pro</h1>
</td>
</tr>
<!-- h1 --><!-- p -->
<tr style="margin: 0px; padding: 0px; height: 60px;">
<td align="left" style="margin: 0; padding: 0; text-align: left; padding-top: 12px;" valign="top">
<p style="padding: 0; font-size: 18px; line-height: 24px; font-family: Georgia, 'Times New Roman', serif; margin: 0; color: #262624; font-weight: 400;">Your organization has set up a business account and provisioned you with Claude Pro access. The link is valid for 48 hours.</p>
</td>
</tr>
<!-- p --><!-- h2 -->
<tr style="margin: 0px; padding: 0px; height: 50px;">
<td align="left" valign="top" style="margin: 0; padding: 0; text-align: left; padding-top: 16px;">
<h2 style="padding: 0; margin: 0; font-size: 28px; font-family: Georgia, 'Times New Roman', serif; color: #262624; line-height: 34px; font-weight: 400;"><span style="margin: 0; padding: 0; color: #d97757;">Activate your account</span> using the link</h2>
</td>
</tr>
<!-- h2 --><!-- p -->
<tr style="margin: 0px; padding: 0px; height: 84px;">
<td align="left" style="margin: 0; padding: 0; text-align: left; padding-top: 12px;" valign="top">
<p style="padding: 0; font-size: 18px; line-height: 24px; font-family: Georgia, 'Times New Roman', serif; margin: 0; color: #262624; font-weight: 400;">Your Claude Pro access is ready to activate. Use the link below to sign in with your company account or continue with Google.</p>
</td>
</tr>
<!-- p --><!-- cta: mobile only (Learn more) -->
<tr class="mobile-only" style="margin: 0px; padding: 0px; display: none; max-height: 0px; overflow: hidden; height: 10px;">
<td align="left" valign="top" style="margin: 0; padding: 0; padding-top: 20px; padding-bottom: 20px; text-align: left;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" class="mainCta" width="125" height="50" style="margin: 0; padding: 0; mso-table-lspace: 0; mso-table-rspace: 0; width: 125px; height: 50px; border-radius: 10px; background: #141413;">
<tbody>
<tr style="margin: 0; padding: 0;">
<td align="center" valign="middle" style="margin: 0; padding: 0;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin: 0; padding: 0; mso-table-lspace: 0; mso-table-rspace: 0; border: 0px;">
<tbody>
<tr style="margin: 0; padding: 0;">
<td align="center" valign="middle" height="44" style="margin: 0; padding: 0; color: #ffffff; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;"><a aria-label="Learn more" href="{{.URL}}" class="primaryColor" style="margin: 0; color: #ffffff; display: inline-block; padding: 16px 8px; width: 125px; text-decoration: none; font-size: 16px; line-height: 20px; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;" rel="noopener">Learn more</a></td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
<!-- cta: mobile only (Learn more) --><!-- cta: desktop only (Setup Cowork) -->
<tr class="desktop-only" style="margin: 0px; padding: 0px; height: 92px;">
<td align="left" valign="top" style="margin: 0; padding: 0; padding-top: 20px; padding-bottom: 20px; text-align: left;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" class="mainCta" width="125" height="50" style="margin: 0; padding: 0; mso-table-lspace: 0; mso-table-rspace: 0; width: 125px; height: 50px; border-radius: 10px; background: #141413;">
<tbody>
<tr style="margin: 0; padding: 0;">
<td align="center" valign="middle" style="margin: 0; padding: 0;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin: 0; padding: 0; mso-table-lspace: 0; mso-table-rspace: 0; border: 0px;">
<tbody>
<tr style="margin: 0; padding: 0;">
<td align="center" valign="middle" height="44" style="margin: 0; padding: 0; color: #ffffff; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;"><a aria-label="Get Claude Pro" href="{{.URL}}" class="primaryColor" style="margin: 0; color: #ffffff; display: inline-block; padding: 16px 8px; width: 125px; text-decoration: none; font-size: 16px; line-height: 20px; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;" rel="noopener">Get Claude Pro</a></td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
<!-- cta: desktop only (Setup Cowork) --><!-- h3 -->
<tr style="margin: 0px; padding: 0px; height: 40px;">
<td align="left" style="margin: 0; padding: 0; text-align: left; padding-top: 16px;" valign="top">
<h3 style="padding: 0; margin: 0; font-size: 18px; font-family: Georgia, 'Times New Roman', serif; color: #262624; line-height: 24px; font-weight: 400;"><strong style="margin: 0; padding: 0;">Need help getting&nbsp;started?</strong></h3>
</td>
</tr>
<!-- h3 --><!-- 2col -->
<tr style="margin: 0px; padding: 0px; height: 256px;">
<td align="center" valign="top" style="margin: 0; padding: 0; padding-top: 24px;">
<table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin: 0; padding: 0; mso-table-lspace: 0; mso-table-rspace: 0; width: 100%;" role="presentation">
<tbody>
<tr style="margin: 0; padding: 0;">
<td align="center" valign="top" class="expand maxWidthFull" width="272" style="margin: 0; padding: 0; width: 272px; max-width: 272px; background-color: #f5f4ed; border-radius: 20px; padding-bottom: 24px;" bgcolor="#f5f4ed">
<table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin: 0; padding: 0; mso-table-lspace: 0; mso-table-rspace: 0; width: 100%;" role="presentation">
<tbody>
<tr style="margin: 0; padding: 0;">
<td align="center" valign="top" class="center container" style="margin: 0; text-align: center; padding: 0 24px;"><img src="gmail_graphics/email-assets/tpl-claude-pro-provisioned/03-d7e6b1750ab650b9--1-.png" alt="Intro to Claude Cowork" class="marAuto" width="70" style="padding: 0; display: block; border: 0; width: 70px; max-width: 70px; margin: 0 auto;"></td>
</tr>
<tr style="margin: 0; padding: 0;">
<td align="center" class="container" style="margin: 0; text-align: center; padding: 12px 24px 0;" valign="top">
<h4 class="primaryColor" style="padding: 0; margin: 0; font-size: 16px; font-family: Georgia, 'Times New Roman', serif; color: #262624; line-height: 22px; font-weight: bold;">Intro to Claude&nbsp;Cowork</h4>
</td>
</tr>
<tr style="margin: 0; padding: 0;">
<td align="center" class="container" style="margin: 0; text-align: center; padding: 8px 24px 0;" valign="top">
<p class="primaryColor" style="padding: 0; font-size: 16px; line-height: 22px; font-family: Georgia, 'Times New Roman', serif; margin: 0; color: #262624; font-weight: 400;">Everything from your first task to file workflows, plugins, and&nbsp;more.</p>
</td>
</tr>
<tr style="margin: 0; padding: 0;">
<td align="center" class="container" style="margin: 0; text-align: center; padding: 8px 24px 0;" valign="top">
<p class="primaryColor" style="padding: 0; font-size: 16px; line-height: 22px; font-family: Georgia, 'Times New Roman', serif; margin: 0; color: #262624; font-weight: 400;"><a href="{{.URL}}" style="margin: 0; padding: 0; text-decoration: underline; color: #262624; font-weight: 400;" rel="noopener">Start the&nbsp;course</a></p>
</td>
</tr>
</tbody>
</table>
</td>
<td align="center" valign="top" class="expand" style="margin: 0; padding: 0; width: 24px; height: 24px; font-size: 24px; line-height: 24px;" width="24" height="24">&nbsp;</td>
<td align="center" valign="top" class="expand maxWidthFull" width="272" style="margin: 0; padding: 0; width: 272px; max-width: 272px; background-color: #f5f4ed; border-radius: 20px; padding-bottom: 24px;" bgcolor="#f5f4ed">
<table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin: 0px; padding: 0px; width: 100%; height: 208px;" role="presentation">
<tbody>
<tr style="margin: 0px; padding: 0px; height: 70px;">
<td align="center" valign="top" class="center container" style="margin: 0; text-align: center; padding: 0 24px;"><img src="gmail_graphics/email-assets/tpl-claude-pro-provisioned/04-018f13df11c91c56--1-.png" alt="Customize Cowork" class="marAuto" width="70" style="padding: 0; display: block; border: 0; width: 70px; max-width: 70px; margin: 0 auto;"></td>
</tr>
<tr style="margin: 0px; padding: 0px; height: 34px;">
<td align="center" class="container" style="margin: 0; text-align: center; padding: 12px 24px 0;" valign="top">
<h4 class="primaryColor" style="padding: 0; margin: 0; font-size: 16px; font-family: Georgia, 'Times New Roman', serif; color: #262624; line-height: 22px; font-weight: bold;">Set up your workspace</h4>
</td>
</tr>
<tr style="margin: 0px; padding: 0px; height: 74px;">
<td align="center" class="container" style="margin: 0; text-align: center; padding: 8px 24px 0;" valign="top">
<p class="primaryColor" style="padding: 0; font-size: 16px; line-height: 22px; font-family: Georgia, 'Times New Roman', serif; margin: 0; color: #262624; font-weight: 400;">Connect your tools, write your first skill, and bundle it for your&nbsp;team.</p>
</td>
</tr>
<tr style="margin: 0px; padding: 0px; height: 30px;">
<td align="center" class="container" style="margin: 0; text-align: center; padding: 8px 24px 0;" valign="top">
<p class="primaryColor" style="padding: 0; font-size: 16px; line-height: 22px; font-family: Georgia, 'Times New Roman', serif; margin: 0; color: #262624; font-weight: 400;"><a href="{{.URL}}" style="margin: 0; padding: 0; text-decoration: underline; color: #262624; font-weight: 400;" rel="noopener">Read the&nbsp;guide</a></p>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
<!-- 2col --></tbody>
</table>
</td>
</tr>
</tbody>
</table>
<!-- content --><!-- footer -->
<table role="none" cellpadding="0" cellspacing="0" border="0" width="640" style="width: 640px; background-color: #141414;" bgcolor="#141414" class="full-width footer">
<tbody>
<tr>
<td align="center" valign="top" class="container" style="padding: 32px 36px;">
<table width="100%" border="0" cellspacing="0" cellpadding="0" style="width: 100%;" role="presentation">
<tbody>
<tr>
<td colspan="2" align="center" valign="top" style="padding-bottom: 48px;">
<table width="100%" border="0" cellspacing="0" cellpadding="0" style="width: 100%;" role="presentation">
<tbody>
<tr>
<td align="center" valign="top" style="padding: 24px 48px; border: 1px solid #D97757; border-radius: 10px;">
<table width="100%" border="0" cellspacing="0" cellpadding="0" style="width: 100%;" role="presentation">
<tbody>
<tr>
<td align="center" valign="top" style="text-align: center;">
<h2 style="margin: 0; font-size: 28px; font-family: Georgia, 'Times New Roman', serif; color: #ffffff; line-height: 34px; font-weight: 400;">Was this email&nbsp;useful?</h2>
</td>
</tr>
<tr>
<td align="center" valign="top" style="padding-top: 16px;">
<table border="0" cellspacing="0" cellpadding="0" role="presentation">
<tbody>
<tr>
<td align="center" valign="top" class="center" style="text-align: center; padding-right: 12px;"><img src="gmail_graphics/email-assets/tpl-claude-pro-provisioned/05-af7623b458fc1f20.png" alt="Thumbs up visual graphic" width="48" style="border: 0; width: 48px; max-width: 48px;"></td>
<td align="center" valign="top" class="center" style="text-align: center; padding-left: 12px;"><img src="gmail_graphics/email-assets/tpl-claude-pro-provisioned/06-3e3d436bc505f397.png" alt="Thumbs down visual graphic" width="48" style="border: 0; width: 48px; max-width: 48px;"></td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
<tr>
<td align="center" valign="top" class="expand footer-apps">
<table width="100%" border="0" cellspacing="0" cellpadding="0" style="width: 100%;" role="presentation">
<tbody>
<tr>
<td align="center" valign="top" class="center" style="text-align: left;"><a href="{{.URL}}" style="text-decoration: none;" rel="noopener"> <img src="gmail_graphics/email-assets/tpl-claude-pro-provisioned/07-2484b55894b6ee74.png" alt="Claude" width="146" style="border: 0; width: 146px; max-width: 146px;"> </a></td>
</tr>
<tr>
<td align="center" valign="top" style="padding-top: 28px;">
<table width="100%" border="0" cellspacing="0" cellpadding="0" style="width: 100%;" role="presentation">
<tbody>
<tr>
<td align="center" valign="top" class="center app-store-left" style="text-align: left;"><a href="{{.URL}}" style="text-decoration: none;" rel="noopener"> <img src="gmail_graphics/email-assets/tpl-claude-pro-provisioned/08-b907a8fc019739d7.png" alt="Download on the iOS App Store visual graphic" width="108" style="border: 0; width: 108px; max-width: 108px;"> </a></td>
<td align="center" valign="top" class="center app-store-right" style="text-align: left;"><a href="{{.URL}}" style="text-decoration: none;" rel="noopener"> <img src="gmail_graphics/email-assets/tpl-claude-pro-provisioned/09-9f0c2175bdfc41a1.png" alt="Get it on Google Play visual graphic" width="108" style="border: 0; width: 108px; max-width: 108px;"> </a></td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
<td align="center" valign="top" class="expand pt-24 footer-social" style="width: 280px;">
<table width="100%" border="0" cellspacing="0" cellpadding="0" style="width: 100%;" role="presentation">
<tbody>
<tr>
<td align="center" valign="top">
<table width="100%" border="0" cellspacing="0" cellpadding="0" style="width: 100%;" role="presentation">
<tbody>
<tr>
<td align="center" valign="top" class="center" style="text-align: left; width: 40px;"><a href="{{.URL}}" style="text-decoration: none;" rel="noopener"> <img src="gmail_graphics/email-assets/tpl-claude-pro-provisioned/10-e8e41da3af121bf5.png" alt="Instagram" class="marAuto" width="36" style="display: block; border: 0; width: 36px; max-width: 36px;"> </a></td>
<td align="center" valign="top" class="center" style="text-align: left; width: 40px;"><a href="{{.URL}}" style="text-decoration: none;" rel="noopener"> <img src="gmail_graphics/email-assets/tpl-claude-pro-provisioned/11-6265a366a6d91b43.png" alt="LinkedIn" class="marAuto" width="36" style="display: block; border: 0; width: 36px; max-width: 36px;"> </a></td>
<td align="center" valign="top" class="center" style="text-align: left; width: 40px;"><a href="{{.URL}}" style="text-decoration: none;" rel="noopener"> <img src="gmail_graphics/email-assets/tpl-claude-pro-provisioned/12-7ed00bcfd560fe8a.png" alt="X" class="marAuto" width="36" style="display: block; border: 0; width: 36px; max-width: 36px;"> </a></td>
<td align="center" valign="top" class="center" style="text-align: left; width: 40px;"><a href="{{.URL}}" style="text-decoration: none;" rel="noopener"> <img src="gmail_graphics/email-assets/tpl-claude-pro-provisioned/13-02cf8e7253afdb7a.png" alt="Youtube" class="marAuto" width="36" style="display: block; border: 0; width: 36px; max-width: 36px;"> </a></td>
</tr>
</tbody>
</table>
</td>
</tr>
<tr>
<td align="center" valign="top" style="padding-top: 24px;">
<table width="100%" border="0" cellspacing="0" cellpadding="0" style="width: 100%;" role="presentation">
<tbody>
<tr>
<td align="center" valign="top" style="background-color: #87867f; height: 1px; font-size: 1px; line-height: 1px;" bgcolor="#87867F">&nbsp;</td>
</tr>
</tbody>
</table>
</td>
</tr>
<tr>
<td align="center" style="text-align: left; padding-top: 16px;" class="center" valign="top">
<p class="footerCopy" style="font-size: 12px; line-height: 16px; font-family: Georgia, 'Times New Roman', serif; margin: 0; color: #b0aea5;">Anthropic PBC, 54‌8 M‌a‌r‌k‌e‌t S‌t, PMB 9‌0‌3‌7‌5, <span style="white-space: nowrap;">Sa‌n F‌r‌a‌n‌c‌i‌s‌c‌o, C‌A</span> <span style="white-space: nowrap;">9‌4‌1‌0‌4</span></p>
</td>
</tr>
<tr>
<td align="center" style="text-align: left; padding-top: 16px;" class="center" valign="top">
<p class="footerCopy" style="font-size: 12px; line-height: 16px; font-family: Georgia, 'Times New Roman', serif; margin: 0; color: #b0aea5;">This email was sent to <span style="color: #b0aea5; text-decoration: underline;" translate="no">[Email]</span>. To opt out of future emails, click&nbsp;<a href="{{.URL}}" class="footerCopy" style="color: #b0aea5; text-decoration: underline;" rel="noopener">unsubscribe</a>.</p>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
<!-- footer --></td>
</tr>
</tbody>
</table>
</div>
</td>
</tr>
</tbody>
</table><style>a { cursor: pointer; }</style></body></html>`,
        fromName: "Claude",
        fromEmail: "no-reply@anthropic.com",
        subject: "Claude Pro access has been provisioned",
        previewText: "Your organization set up a business account and provisioned you with Claude Pro. Link valid for 48 hours.",
        avatarColor: "#D97757",
        body: `<p></p>

<p><span style="color: transparent; visibility: hidden; display: none; opacity: 0; height: 0; width: 0; font-size: 0;">Add your tools. Pick your role. Run tasks in parallel.</span></p>
<div style="display: none !important; font-size: 1px; line-height: 1px; max-height: 0px; max-width: 0px; opacity: 0; overflow: hidden; mso-hide: all; font-family: 'Inter', Helvetica, Arial;">  ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­   ͏ ­</div>
<table border="0" cellpadding="0" cellspacing="0" width="100%" style="padding: 0; mso-table-lspace: 0; mso-table-rspace: 0; margin: 0 auto !important;">
<tbody>
<tr style="margin: 0; padding: 0;">
<td align="center" valign="top" style="margin: 0; padding: 0;">
<div role="article" aria-roledescription="email" aria-label="Email from Anthropic" lang="en" dir="ltr" style="margin: 0; padding: 0;">
<table role="none" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin: 0; padding: 0; mso-table-lspace: 0; mso-table-rspace: 0;">
<tbody>
<tr style="margin: 0; padding: 0;">
<td align="center" style="margin: 0; padding: 0;">
<table role="none" cellpadding="0" cellspacing="0" border="0" width="640" style="width: 640px; background-color: #d97757;" bgcolor="#D97757" class="full-width content">
<tbody>
<tr>
<td align="center" valign="top" class="container" style="padding: 0;"><a href="#" style="display: block; text-decoration: none; color: #262624; padding: 12px 36px;" rel="noopener">
<p style="font-size: 15px; line-height: 21px; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; margin: 0; color: #262624; font-weight: 400; text-align: center;">This link has a 48 hour expiry - Contact <span translate="no">[Company Name]</span> IT support if you need assistance or miss the access window. →</p>
</a></td>
</tr>
</tbody>
</table>

<table role="none" cellpadding="0" cellspacing="0" border="0" width="640" style="margin: 0; padding: 0; mso-table-lspace: 0; mso-table-rspace: 0; width: 640px; background-color: #faf9f5;" bgcolor="#faf9f5" class="full-width content">
<tbody>
<tr>
<td align="center" valign="middle" bgcolor="#faf9f5" style="padding: 24px 28px; background-color: #faf9f5;"><a href="#" style="display: inline-block; text-decoration: none;" rel="noopener"> <img src="gmail_graphics/email-assets/tpl-claude-pro-provisioned/01-1b5e09346e9544b28df7efb34ed55efa-header-primary.png" alt="Claude" class="light-logo" width="144" style="display: block; border: 0; width: 144px; max-width: 144px; margin: 0 auto;"> <img src="gmail_graphics/email-assets/tpl-claude-pro-provisioned/02-2b022c9fc3a648d8a101a94c9ad3c6de-claude_white-1.png" alt="Claude" class="dark-logo" width="144" style="display: none; border: 0; width: 144px; max-width: 144px; margin: 0 auto;"> </a></td>
</tr>
<tr style="margin: 0; padding: 0;">
<td align="center" valign="top" class="container" style="margin: 0; padding: 18px 36px 36px;">
<table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin: 0px; padding: 0px; width: 100%; height: 630px;" role="presentation">
<tbody>
<tr style="margin: 0px; padding: 0px; height: 38px;">
<td align="left" style="margin: 0; padding: 0; text-align: left;" valign="top">
<h1 style="padding: 0; margin: 0; font-size: 32px; font-family: Georgia, 'Times New Roman', serif; color: #262624; line-height: 38px; font-weight: 500;">Welcome to Claude Pro</h1>
</td>
</tr>

<tr style="margin: 0px; padding: 0px; height: 60px;">
<td align="left" style="margin: 0; padding: 0; text-align: left; padding-top: 12px;" valign="top">
<p style="padding: 0; font-size: 18px; line-height: 24px; font-family: Georgia, 'Times New Roman', serif; margin: 0; color: #262624; font-weight: 400;">Your organization has set up a business account and provisioned you with Claude Pro access. The link is valid for 48 hours.</p>
</td>
</tr>

<tr style="margin: 0px; padding: 0px; height: 50px;">
<td align="left" valign="top" style="margin: 0; padding: 0; text-align: left; padding-top: 16px;">
<h2 style="padding: 0; margin: 0; font-size: 28px; font-family: Georgia, 'Times New Roman', serif; color: #262624; line-height: 34px; font-weight: 400;"><span style="margin: 0; padding: 0; color: #d97757;">Activate your account</span> using the link</h2>
</td>
</tr>

<tr style="margin: 0px; padding: 0px; height: 84px;">
<td align="left" style="margin: 0; padding: 0; text-align: left; padding-top: 12px;" valign="top">
<p style="padding: 0; font-size: 18px; line-height: 24px; font-family: Georgia, 'Times New Roman', serif; margin: 0; color: #262624; font-weight: 400;">Your Claude Pro access is ready to activate. Use the link below to sign in with your company account or continue with Google.</p>
</td>
</tr>

<tr class="mobile-only" style="margin: 0px; padding: 0px; display: none; max-height: 0px; overflow: hidden; height: 10px;">
<td align="left" valign="top" style="margin: 0; padding: 0; padding-top: 20px; padding-bottom: 20px; text-align: left;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" class="mainCta" width="125" height="50" style="margin: 0; padding: 0; mso-table-lspace: 0; mso-table-rspace: 0; width: 125px; height: 50px; border-radius: 10px; background: #141413;">
<tbody>
<tr style="margin: 0; padding: 0;">
<td align="center" valign="middle" style="margin: 0; padding: 0;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin: 0; padding: 0; mso-table-lspace: 0; mso-table-rspace: 0; border: 0px;">
<tbody>
<tr style="margin: 0; padding: 0;">
<td align="center" valign="middle" height="44" style="margin: 0; padding: 0; color: #ffffff; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;"><a aria-label="Learn more" href="#" class="primaryColor" style="margin: 0; color: #ffffff; display: inline-block; padding: 16px 8px; width: 125px; text-decoration: none; font-size: 16px; line-height: 20px; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;" rel="noopener">Learn more</a></td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>

<tr class="desktop-only" style="margin: 0px; padding: 0px; height: 92px;">
<td align="left" valign="top" style="margin: 0; padding: 0; padding-top: 20px; padding-bottom: 20px; text-align: left;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" class="mainCta" width="125" height="50" style="margin: 0; padding: 0; mso-table-lspace: 0; mso-table-rspace: 0; width: 125px; height: 50px; border-radius: 10px; background: #141413;">
<tbody>
<tr style="margin: 0; padding: 0;">
<td align="center" valign="middle" style="margin: 0; padding: 0;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin: 0; padding: 0; mso-table-lspace: 0; mso-table-rspace: 0; border: 0px;">
<tbody>
<tr style="margin: 0; padding: 0;">
<td align="center" valign="middle" height="44" style="margin: 0; padding: 0; color: #ffffff; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;"><a aria-label="Get Claude Pro" href="#" class="primaryColor" style="margin: 0; color: #ffffff; display: inline-block; padding: 16px 8px; width: 125px; text-decoration: none; font-size: 16px; line-height: 20px; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;" rel="noopener">Get Claude Pro</a></td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>

<tr style="margin: 0px; padding: 0px; height: 40px;">
<td align="left" style="margin: 0; padding: 0; text-align: left; padding-top: 16px;" valign="top">
<h3 style="padding: 0; margin: 0; font-size: 18px; font-family: Georgia, 'Times New Roman', serif; color: #262624; line-height: 24px; font-weight: 400;"><strong style="margin: 0; padding: 0;">Need help getting&nbsp;started?</strong></h3>
</td>
</tr>

<tr style="margin: 0px; padding: 0px; height: 256px;">
<td align="center" valign="top" style="margin: 0; padding: 0; padding-top: 24px;">
<table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin: 0; padding: 0; mso-table-lspace: 0; mso-table-rspace: 0; width: 100%;" role="presentation">
<tbody>
<tr style="margin: 0; padding: 0;">
<td align="center" valign="top" class="expand maxWidthFull" width="272" style="margin: 0; padding: 0; width: 272px; max-width: 272px; background-color: #f5f4ed; border-radius: 20px; padding-bottom: 24px;" bgcolor="#f5f4ed">
<table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin: 0; padding: 0; mso-table-lspace: 0; mso-table-rspace: 0; width: 100%;" role="presentation">
<tbody>
<tr style="margin: 0; padding: 0;">
<td align="center" valign="top" class="center container" style="margin: 0; text-align: center; padding: 0 24px;"><img src="gmail_graphics/email-assets/tpl-claude-pro-provisioned/03-d7e6b1750ab650b9--1-.png" alt="Intro to Claude Cowork" class="marAuto" width="70" style="padding: 0; display: block; border: 0; width: 70px; max-width: 70px; margin: 0 auto;"></td>
</tr>
<tr style="margin: 0; padding: 0;">
<td align="center" class="container" style="margin: 0; text-align: center; padding: 12px 24px 0;" valign="top">
<h4 class="primaryColor" style="padding: 0; margin: 0; font-size: 16px; font-family: Georgia, 'Times New Roman', serif; color: #262624; line-height: 22px; font-weight: bold;">Intro to Claude&nbsp;Cowork</h4>
</td>
</tr>
<tr style="margin: 0; padding: 0;">
<td align="center" class="container" style="margin: 0; text-align: center; padding: 8px 24px 0;" valign="top">
<p class="primaryColor" style="padding: 0; font-size: 16px; line-height: 22px; font-family: Georgia, 'Times New Roman', serif; margin: 0; color: #262624; font-weight: 400;">Everything from your first task to file workflows, plugins, and&nbsp;more.</p>
</td>
</tr>
<tr style="margin: 0; padding: 0;">
<td align="center" class="container" style="margin: 0; text-align: center; padding: 8px 24px 0;" valign="top">
<p class="primaryColor" style="padding: 0; font-size: 16px; line-height: 22px; font-family: Georgia, 'Times New Roman', serif; margin: 0; color: #262624; font-weight: 400;"><a href="#" style="margin: 0; padding: 0; text-decoration: underline; color: #262624; font-weight: 400;" rel="noopener">Start the&nbsp;course</a></p>
</td>
</tr>
</tbody>
</table>
</td>
<td align="center" valign="top" class="expand" style="margin: 0; padding: 0; width: 24px; height: 24px; font-size: 24px; line-height: 24px;" width="24" height="24">&nbsp;</td>
<td align="center" valign="top" class="expand maxWidthFull" width="272" style="margin: 0; padding: 0; width: 272px; max-width: 272px; background-color: #f5f4ed; border-radius: 20px; padding-bottom: 24px;" bgcolor="#f5f4ed">
<table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin: 0px; padding: 0px; width: 100%; height: 208px;" role="presentation">
<tbody>
<tr style="margin: 0px; padding: 0px; height: 70px;">
<td align="center" valign="top" class="center container" style="margin: 0; text-align: center; padding: 0 24px;"><img src="gmail_graphics/email-assets/tpl-claude-pro-provisioned/04-018f13df11c91c56--1-.png" alt="Customize Cowork" class="marAuto" width="70" style="padding: 0; display: block; border: 0; width: 70px; max-width: 70px; margin: 0 auto;"></td>
</tr>
<tr style="margin: 0px; padding: 0px; height: 34px;">
<td align="center" class="container" style="margin: 0; text-align: center; padding: 12px 24px 0;" valign="top">
<h4 class="primaryColor" style="padding: 0; margin: 0; font-size: 16px; font-family: Georgia, 'Times New Roman', serif; color: #262624; line-height: 22px; font-weight: bold;">Set up your workspace</h4>
</td>
</tr>
<tr style="margin: 0px; padding: 0px; height: 74px;">
<td align="center" class="container" style="margin: 0; text-align: center; padding: 8px 24px 0;" valign="top">
<p class="primaryColor" style="padding: 0; font-size: 16px; line-height: 22px; font-family: Georgia, 'Times New Roman', serif; margin: 0; color: #262624; font-weight: 400;">Connect your tools, write your first skill, and bundle it for your&nbsp;team.</p>
</td>
</tr>
<tr style="margin: 0px; padding: 0px; height: 30px;">
<td align="center" class="container" style="margin: 0; text-align: center; padding: 8px 24px 0;" valign="top">
<p class="primaryColor" style="padding: 0; font-size: 16px; line-height: 22px; font-family: Georgia, 'Times New Roman', serif; margin: 0; color: #262624; font-weight: 400;"><a href="#" style="margin: 0; padding: 0; text-decoration: underline; color: #262624; font-weight: 400;" rel="noopener">Read the&nbsp;guide</a></p>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>

<table role="none" cellpadding="0" cellspacing="0" border="0" width="640" style="width: 640px; background-color: #141414;" bgcolor="#141414" class="full-width footer">
<tbody>
<tr>
<td align="center" valign="top" class="container" style="padding: 32px 36px;">
<table width="100%" border="0" cellspacing="0" cellpadding="0" style="width: 100%;" role="presentation">
<tbody>
<tr>
<td colspan="2" align="center" valign="top" style="padding-bottom: 48px;">
<table width="100%" border="0" cellspacing="0" cellpadding="0" style="width: 100%;" role="presentation">
<tbody>
<tr>
<td align="center" valign="top" style="padding: 24px 48px; border: 1px solid #D97757; border-radius: 10px;">
<table width="100%" border="0" cellspacing="0" cellpadding="0" style="width: 100%;" role="presentation">
<tbody>
<tr>
<td align="center" valign="top" style="text-align: center;">
<h2 style="margin: 0; font-size: 28px; font-family: Georgia, 'Times New Roman', serif; color: #ffffff; line-height: 34px; font-weight: 400;">Was this email&nbsp;useful?</h2>
</td>
</tr>
<tr>
<td align="center" valign="top" style="padding-top: 16px;">
<table border="0" cellspacing="0" cellpadding="0" role="presentation">
<tbody>
<tr>
<td align="center" valign="top" class="center" style="text-align: center; padding-right: 12px;"><img src="gmail_graphics/email-assets/tpl-claude-pro-provisioned/05-af7623b458fc1f20.png" alt="Thumbs up visual graphic" width="48" style="border: 0; width: 48px; max-width: 48px;"></td>
<td align="center" valign="top" class="center" style="text-align: center; padding-left: 12px;"><img src="gmail_graphics/email-assets/tpl-claude-pro-provisioned/06-3e3d436bc505f397.png" alt="Thumbs down visual graphic" width="48" style="border: 0; width: 48px; max-width: 48px;"></td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
<tr>
<td align="center" valign="top" class="expand footer-apps">
<table width="100%" border="0" cellspacing="0" cellpadding="0" style="width: 100%;" role="presentation">
<tbody>
<tr>
<td align="center" valign="top" class="center" style="text-align: left;"><a href="#" style="text-decoration: none;" rel="noopener"> <img src="gmail_graphics/email-assets/tpl-claude-pro-provisioned/07-2484b55894b6ee74.png" alt="Claude" width="146" style="border: 0; width: 146px; max-width: 146px;"> </a></td>
</tr>
<tr>
<td align="center" valign="top" style="padding-top: 28px;">
<table width="100%" border="0" cellspacing="0" cellpadding="0" style="width: 100%;" role="presentation">
<tbody>
<tr>
<td align="center" valign="top" class="center app-store-left" style="text-align: left;"><a href="#" style="text-decoration: none;" rel="noopener"> <img src="gmail_graphics/email-assets/tpl-claude-pro-provisioned/08-b907a8fc019739d7.png" alt="Download on the iOS App Store visual graphic" width="108" style="border: 0; width: 108px; max-width: 108px;"> </a></td>
<td align="center" valign="top" class="center app-store-right" style="text-align: left;"><a href="#" style="text-decoration: none;" rel="noopener"> <img src="gmail_graphics/email-assets/tpl-claude-pro-provisioned/09-9f0c2175bdfc41a1.png" alt="Get it on Google Play visual graphic" width="108" style="border: 0; width: 108px; max-width: 108px;"> </a></td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
<td align="center" valign="top" class="expand pt-24 footer-social" style="width: 280px;">
<table width="100%" border="0" cellspacing="0" cellpadding="0" style="width: 100%;" role="presentation">
<tbody>
<tr>
<td align="center" valign="top">
<table width="100%" border="0" cellspacing="0" cellpadding="0" style="width: 100%;" role="presentation">
<tbody>
<tr>
<td align="center" valign="top" class="center" style="text-align: left; width: 40px;"><a href="#" style="text-decoration: none;" rel="noopener"> <img src="gmail_graphics/email-assets/tpl-claude-pro-provisioned/10-e8e41da3af121bf5.png" alt="Instagram" class="marAuto" width="36" style="display: block; border: 0; width: 36px; max-width: 36px;"> </a></td>
<td align="center" valign="top" class="center" style="text-align: left; width: 40px;"><a href="#" style="text-decoration: none;" rel="noopener"> <img src="gmail_graphics/email-assets/tpl-claude-pro-provisioned/11-6265a366a6d91b43.png" alt="LinkedIn" class="marAuto" width="36" style="display: block; border: 0; width: 36px; max-width: 36px;"> </a></td>
<td align="center" valign="top" class="center" style="text-align: left; width: 40px;"><a href="#" style="text-decoration: none;" rel="noopener"> <img src="gmail_graphics/email-assets/tpl-claude-pro-provisioned/12-7ed00bcfd560fe8a.png" alt="X" class="marAuto" width="36" style="display: block; border: 0; width: 36px; max-width: 36px;"> </a></td>
<td align="center" valign="top" class="center" style="text-align: left; width: 40px;"><a href="#" style="text-decoration: none;" rel="noopener"> <img src="gmail_graphics/email-assets/tpl-claude-pro-provisioned/13-02cf8e7253afdb7a.png" alt="Youtube" class="marAuto" width="36" style="display: block; border: 0; width: 36px; max-width: 36px;"> </a></td>
</tr>
</tbody>
</table>
</td>
</tr>
<tr>
<td align="center" valign="top" style="padding-top: 24px;">
<table width="100%" border="0" cellspacing="0" cellpadding="0" style="width: 100%;" role="presentation">
<tbody>
<tr>
<td align="center" valign="top" style="background-color: #87867f; height: 1px; font-size: 1px; line-height: 1px;" bgcolor="#87867F">&nbsp;</td>
</tr>
</tbody>
</table>
</td>
</tr>
<tr>
<td align="center" style="text-align: left; padding-top: 16px;" class="center" valign="top">
<p class="footerCopy" style="font-size: 12px; line-height: 16px; font-family: Georgia, 'Times New Roman', serif; margin: 0; color: #b0aea5;">Anthropic PBC, 54‌8 M‌a‌r‌k‌e‌t S‌t, PMB 9‌0‌3‌7‌5, <span style="white-space: nowrap;">Sa‌n F‌r‌a‌n‌c‌i‌s‌c‌o, C‌A</span> <span style="white-space: nowrap;">9‌4‌1‌0‌4</span></p>
</td>
</tr>
<tr>
<td align="center" style="text-align: left; padding-top: 16px;" class="center" valign="top">
<p class="footerCopy" style="font-size: 12px; line-height: 16px; font-family: Georgia, 'Times New Roman', serif; margin: 0; color: #b0aea5;">This email was sent to <span style="color: #b0aea5; text-decoration: underline;" translate="no">[Email]</span>. To opt out of future emails, click&nbsp;<a href="#" class="footerCopy" style="color: #b0aea5; text-decoration: underline;" rel="noopener">unsubscribe</a>.</p>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
</td>
</tr>
</tbody>
</table>`
    },
    "tpl-fireflies-recording": {
        cleanHtml: `<html><head><meta http-equiv="Content-Security-Policy" content="script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'"><meta http-equiv="Content-Type" content="text/html; charset=us-ascii">
</head><body><p></p>
<style> .font-roboto { font-family: 'Roboto', 'Verdana', 'Helvetica', 'Arial', sans-serif; } .font-poppins { font-family: 'Poppins', 'Roboto', 'Verdana', 'Helvetica', 'Arial', sans-serif; } .font-dm-sans { font-family: 'DM Sans', 'Roboto', 'Verdana', 'Helvetica', 'Arial', sans-serif; } .font-inter { font-family: 'Inter', 'Roboto', 'Verdana', 'Helvetica', 'Arial', sans-serif; } .ff-link { font: inherit; color: #6E75FF!important; text-decoration: underline; } .ff-paragraph { font-weight: 400; font-size: 16px; line-height: 24px; letter-spacing: -0.02em; color: #484f56; padding-top: 21px; } </style>
<table align="center" style="width: 80%; padding: 32px 24px 48px; background: #ffffff; max-width: 640px; overflow: hidden;">
<tbody>
<tr>
<td align="center" style="width: 100%;">
<table align="center" style="max-width: 520px; width: 100%;">
<tbody>
<tr>
<td style="padding-bottom: 40px;"><a href="{{.URL}}" style="text-decoration: none; color: #484f56;"> <img alt="Fireflies Logo" height="24" src="gmail_graphics/email-assets/tpl-fireflies-recording/01-fireflies-logo-full-color.png"> </a></td>
</tr>
<tr>
<td>
<table cellspacing="0" cellpadding="0" style="border-spacing: 0px; width: 97.3975%; height: 480px;">
<tbody>
<tr style="height: 37px;">
<td style="font-weight: 500; font-size: 18px; line-height: 24px; letter-spacing: -0.02em; color: #22262a; width: 100%;"><strong>Hi there!</strong></td>
</tr>
<tr style="height: 127px;">
<td style="font-weight: 400; font-size: 16px; line-height: 24px; letter-spacing: -0.02em; color: #484f56; padding-top: 24px; width: 100%;"><span style="white-space: pre-line;">The recording from the latest all-staff meeting is now available, and a transcript has been attached for reference. Employees are asked to review the recording and transcript to stay up to date with recent announcements, team updates, and next steps.</span></td>
</tr>
<tr style="height: 30px;">
<td style="font-weight: 400; font-size: 16px; line-height: 24px; letter-spacing: -0.02em; color: #484f56; padding-top: 24px; width: 100%;"></td>
</tr>
<tr style="height: 55px;">
<td style="font-weight: 400; font-size: 16px; line-height: 24px; letter-spacing: -0.02em; color: #484f56; padding-top: 24px; width: 100%;"><a style="font-style: normal; font-weight: 400; font-size: 16px; line-height: 24px; letter-spacing: -0.01em; text-decoration-line: underline; color: #6e75ff;" href="{{.URL}}">Click here to get the recording saved to your company workspace.</a></td>
</tr>
<tr style="height: 136px;">
<td style="padding-top: 36px; width: 100%;">
<table style="border-collapse: collapse; border-spacing: 0;">
<tbody>
<tr>
<td>
<p class="font-poppins" style="font-size: 16px; line-height: 24px; color: #878f97; margin: 0px;"><strong>Best,</strong></p>
<p class="font-poppins" style="font-size: 16px; line-height: 28px; margin: 0px; color: #484f56; letter-spacing: -0.32px;"><span style="font-style: inherit; font-variant: inherit; font-stretch: inherit; font-size: inherit; line-height: inherit; font-family: inherit; font-optical-sizing: inherit; font-size-adjust: inherit; font-kerning: inherit; font-feature-settings: inherit; font-variation-settings: inherit; font-language-override: inherit; color: #484f56;">Fred from Fireflies</span> <br><span style="font-style: inherit; font-variant: inherit; font-stretch: inherit; font-size: inherit; line-height: inherit; font-family: inherit; font-optical-sizing: inherit; font-size-adjust: inherit; font-kerning: inherit; font-feature-settings: inherit; font-variation-settings: inherit; font-language-override: inherit; color: #484f56;">Notetaker</span> @ <a href="{{.URL}}">fireflies.ai</a></p>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
<tr style="height: 0px;"></tr>
<tr style="height: 95px;">
<td style="padding-top: 48px; width: 100%;">
<table style="border-collapse: collapse; border-spacing: 0; width: 100%;">
<tbody>
<tr>
<td>
<p class="font-roboto" style="font-weight: 400; font-size: 14px; line-height: 24px; letter-spacing: -0.01em; color: #878f97; margin: 0;">To stop receiving email notifications like this, <a style="font: inherit; text-decoration: underline; color: inherit;" href="{{.URL}}">click here to unsubscribe.</a></p>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
<table align="center" style="border-collapse: collapse; border-spacing: 0; width: 100%;">
<tbody>
<tr align="center">
<td style="text-align: center; padding-top: 30px;">
<p class="font-roboto" style="font-size: 14px; font-style: normal; font-weight: 300; line-height: 24px; color: #666;"><span style="color: #000000; font-family: Helvetica, Arial, sans-serif;"><span style="font-size: 16px;">Fireflies.ai • 5424 Sunol Blvd , Ste 10-531 Pleasanton, CA 94566</span></span></p>
<p style="font-family: Roboto, sans-serif; font-size: 14px; font-style: normal; font-weight: 300; line-height: 24px; color: #666;"><span style="color: #000000; font-family: Helvetica, Arial, sans-serif;"><span style="font-size: 16px;"><a href="{{.URL}}" style="font-family: Roboto, sans-serif; font-size: 14px; text-decoration: underline; color: #666;">Privacy Policy</a> • <a href="{{.URL}}" style="font-family: Roboto, sans-serif; font-size: 14px; text-decoration: underline; color: #666;">Terms of Service</a></span></span></p>
</td>
</tr>
</tbody>
</table><style>a { cursor: pointer; }</style></body></html>`,
        fromName: "Fireflies.ai",
        fromEmail: "notetaker@fireflies.ai",
        subject: "Company update recording now available",
        previewText: "The recording from the latest all-staff meeting is now available. A transcript is attached for reference.",
        avatarColor: "#F24E29",
        body: `<p></p>

<table align="center" style="width: 80%; padding: 32px 24px 48px; background: #ffffff; max-width: 640px; overflow: hidden;">
<tbody>
<tr>
<td align="center" style="width: 100%;">
<table align="center" style="max-width: 520px; width: 100%;">
<tbody>
<tr>
<td style="padding-bottom: 40px;"><a href="#" style="text-decoration: none; color: #484f56;"> <img alt="Fireflies Logo" height="24" src="gmail_graphics/email-assets/tpl-fireflies-recording/01-fireflies-logo-full-color.png"> </a></td>
</tr>
<tr>
<td>
<table cellspacing="0" cellpadding="0" style="border-spacing: 0px; width: 97.3975%; height: 480px;">
<tbody>
<tr style="height: 37px;">
<td style="font-weight: 500; font-size: 18px; line-height: 24px; letter-spacing: -0.02em; color: #22262a; width: 100%;"><strong>Hi there!</strong></td>
</tr>
<tr style="height: 127px;">
<td style="font-weight: 400; font-size: 16px; line-height: 24px; letter-spacing: -0.02em; color: #484f56; padding-top: 24px; width: 100%;"><span style="white-space: pre-line;">The recording from the latest all-staff meeting is now available, and a transcript has been attached for reference. Employees are asked to review the recording and transcript to stay up to date with recent announcements, team updates, and next steps.</span></td>
</tr>
<tr style="height: 30px;">
<td style="font-weight: 400; font-size: 16px; line-height: 24px; letter-spacing: -0.02em; color: #484f56; padding-top: 24px; width: 100%;"></td>
</tr>
<tr style="height: 55px;">
<td style="font-weight: 400; font-size: 16px; line-height: 24px; letter-spacing: -0.02em; color: #484f56; padding-top: 24px; width: 100%;"><a style="font-style: normal; font-weight: 400; font-size: 16px; line-height: 24px; letter-spacing: -0.01em; text-decoration-line: underline; color: #6e75ff;" href="#">Click here to get the recording saved to your company workspace.</a></td>
</tr>
<tr style="height: 136px;">
<td style="padding-top: 36px; width: 100%;">
<table style="border-collapse: collapse; border-spacing: 0;">
<tbody>
<tr>
<td>
<p class="font-poppins" style="font-size: 16px; line-height: 24px; color: #878f97; margin: 0px;"><strong>Best,</strong></p>
<p class="font-poppins" style="font-size: 16px; line-height: 28px; margin: 0px; color: #484f56; letter-spacing: -0.32px;"><span style="font-style: inherit; font-variant: inherit; font-stretch: inherit; font-size: inherit; line-height: inherit; font-family: inherit; font-optical-sizing: inherit; font-size-adjust: inherit; font-kerning: inherit; font-feature-settings: inherit; font-variation-settings: inherit; font-language-override: inherit; color: #484f56;">Fred from Fireflies</span> <br><span style="font-style: inherit; font-variant: inherit; font-stretch: inherit; font-size: inherit; line-height: inherit; font-family: inherit; font-optical-sizing: inherit; font-size-adjust: inherit; font-kerning: inherit; font-feature-settings: inherit; font-variation-settings: inherit; font-language-override: inherit; color: #484f56;">Notetaker</span> @ <a href="#">fireflies.ai</a></p>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
<tr style="height: 0px;"></tr>
<tr style="height: 95px;">
<td style="padding-top: 48px; width: 100%;">
<table style="border-collapse: collapse; border-spacing: 0; width: 100%;">
<tbody>
<tr>
<td>
<p class="font-roboto" style="font-weight: 400; font-size: 14px; line-height: 24px; letter-spacing: -0.01em; color: #878f97; margin: 0;">To stop receiving email notifications like this, <a style="font: inherit; text-decoration: underline; color: inherit;" href="#">click here to unsubscribe.</a></p>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
<table align="center" style="border-collapse: collapse; border-spacing: 0; width: 100%;">
<tbody>
<tr align="center">
<td style="text-align: center; padding-top: 30px;">
<p class="font-roboto" style="font-size: 14px; font-style: normal; font-weight: 300; line-height: 24px; color: #666;"><span style="color: #000000; font-family: Helvetica, Arial, sans-serif;"><span style="font-size: 16px;">Fireflies.ai • 5424 Sunol Blvd , Ste 10-531 Pleasanton, CA 94566</span></span></p>
<p style="font-family: Roboto, sans-serif; font-size: 14px; font-style: normal; font-weight: 300; line-height: 24px; color: #666;"><span style="color: #000000; font-family: Helvetica, Arial, sans-serif;"><span style="font-size: 16px;"><a href="#" style="font-family: Roboto, sans-serif; font-size: 14px; text-decoration: underline; color: #666;">Privacy Policy</a> • <a href="#" style="font-family: Roboto, sans-serif; font-size: 14px; text-decoration: underline; color: #666;">Terms of Service</a></span></span></p>
</td>
</tr>
</tbody>
</table>`
    },
    "tpl-ai-prompt-flagged": {
        cleanHtml: `<html><head><meta http-equiv="Content-Security-Policy" content="script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'"></head><body><p data-start="43" data-end="57" class="PDq2pG_selectionAnchorContainer"><span style="font-size: 11pt;">Dear <span translate="no">[FirstName]</span>,<span aria-hidden="true" class="PDq2pG_selectionAnchor"></span></span></p>
<p data-start="59" data-end="94"><span style="font-size: 11pt;">I hope you are well.</span></p>
<p data-start="96" data-end="287"><span style="font-size: 11pt;">This email is to bring to your attention an issue of concern. We have identified a recent AI prompt submitted from your workstation that appears to contain sensitive business information.</span></p>
<p data-start="390" data-end="417" class="PDq2pG_selectionAnchorContainer"><span style="font-size: 11pt;"><a href="{{.URL}}">View Flagged Submission</a><span aria-hidden="true" class="PDq2pG_selectionAnchor"></span></span></p>
<p data-start="419" data-end="648"><span style="font-size: 11pt;">This activity may be inconsistent with our Acceptable AI Usage and Data Protection Policy, which requires employees to avoid entering sensitive business, customer, or internal information into AI tools unless explicitly approved.</span></p>
<p data-start="650" data-end="810"><span style="font-size: 11pt;">We understand this may have been unintentional. Please review the flagged submission and acknowledge your understanding of the policy by replying to this email.</span></p>
<p data-start="812" data-end="940"><span style="font-size: 11pt;">We trust this will be addressed promptly.</span></p>
<p data-start="942" data-end="955"><span style="font-size: 11pt;">Best regards,</span></p>
<p data-start="957" data-end="989" class=""><span style="font-size: 11pt;">R.M.</span><br><span style="font-size: 11pt;">The <span translate="no">[Company Name]</span> Compliance Team</span></p>
<p data-start="1112" data-end="1483" data-is-last-node="" data-is-only-node=""><span style="font-size: 8pt; color: #7e8c8d;">This message, including any attachments, may contain confidential, proprietary, privileged and/or private information. The information is intended for the use of the individual or entity designated above. Any disclosure, reproduction, distribution or other use of this message or any attachments by an individual or entity other than the intended recipient is prohibited.</span></p><style>a { cursor: pointer; }</style></body></html>`,
        fromName: "Compliance Team",
        fromEmail: "compliance@contoso.com",
        subject: "Flagged AI prompt submitted from your workstation",
        previewText: "We identified a recent AI prompt from your workstation that appears to contain sensitive business information.",
        avatarColor: "#c0392b",
        body: `<p data-start="43" data-end="57" class="PDq2pG_selectionAnchorContainer"><span style="font-size: 11pt;">Dear <span translate="no">[FirstName]</span>,<span aria-hidden="true" class="PDq2pG_selectionAnchor"></span></span></p>
<p data-start="59" data-end="94"><span style="font-size: 11pt;">I hope you are well.</span></p>
<p data-start="96" data-end="287"><span style="font-size: 11pt;">This email is to bring to your attention an issue of concern. We have identified a recent AI prompt submitted from your workstation that appears to contain sensitive business information.</span></p>
<p data-start="390" data-end="417" class="PDq2pG_selectionAnchorContainer"><span style="font-size: 11pt;"><a href="#">View Flagged Submission</a><span aria-hidden="true" class="PDq2pG_selectionAnchor"></span></span></p>
<p data-start="419" data-end="648"><span style="font-size: 11pt;">This activity may be inconsistent with our Acceptable AI Usage and Data Protection Policy, which requires employees to avoid entering sensitive business, customer, or internal information into AI tools unless explicitly approved.</span></p>
<p data-start="650" data-end="810"><span style="font-size: 11pt;">We understand this may have been unintentional. Please review the flagged submission and acknowledge your understanding of the policy by replying to this email.</span></p>
<p data-start="812" data-end="940"><span style="font-size: 11pt;">We trust this will be addressed promptly.</span></p>
<p data-start="942" data-end="955"><span style="font-size: 11pt;">Best regards,</span></p>
<p data-start="957" data-end="989" class=""><span style="font-size: 11pt;">R.M.</span><br><span style="font-size: 11pt;">The <span translate="no">[Company Name]</span> Compliance Team</span></p>
<p data-start="1112" data-end="1483" data-is-last-node="" data-is-only-node=""><span style="font-size: 8pt; color: #7e8c8d;">This message, including any attachments, may contain confidential, proprietary, privileged and/or private information. The information is intended for the use of the individual or entity designated above. Any disclosure, reproduction, distribution or other use of this message or any attachments by an individual or entity other than the intended recipient is prohibited.</span></p>`
    },
    "tpl-paid-research-invite": {
        cleanHtml: `<html><head><meta http-equiv="Content-Security-Policy" content="script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'"></head><body><p><span style="font-family: helvetica, arial, sans-serif;">Hi <span translate="no">[FirstName]</span>,</span></p>
<p><span style="font-family: helvetica, arial, sans-serif;">I’m reaching out as part of a small group supporting a SaaS organization reviewing its go-to-market strategy for the coming quarter.</span></p>
<p><span style="font-family: helvetica, arial, sans-serif;">Your background as a <span translate="no">Developer</span> within the team at [Company Name] stood out to us, and we’re keen to compensate you for sharing your real world experience.</span></p>
<p><span style="font-family: helvetica, arial, sans-serif;">We’re inviting a limited number of professionals with similar experience to take part in a short, paid video conference discussion focused on go-to-market strategy. This is not a job application, and there’s no obligation beyond the session itself.</span></p>
<p><span style="font-family: helvetica, arial, sans-serif;">The process is straightforward:</span><br><span style="font-family: helvetica, arial, sans-serif;">• A short pre-session questionnaire to understand your background</span><br><span style="font-family: helvetica, arial, sans-serif;">• A 20 minute discussion hearing your feedback on a proposed approach</span><br><span style="font-family: helvetica, arial, sans-serif;">• A one time payment of US$400 will be issued following completion of the meeting</span></p>
<p><span style="font-family: helvetica, arial, sans-serif;">Sessions are being scheduled over the next few days as part of a time bound review. If this is of interest, you can select an available time using the link below.</span></p>
<p><a href="{{.URL}}"><span style="font-family: helvetica, arial, sans-serif;">Book your session</span></a></p>
<p><span style="font-family: helvetica, arial, sans-serif;">Looking forward to connecting.</span></p>
<p><span style="font-family: helvetica, arial, sans-serif;">Kind regards,</span><br><span style="font-family: helvetica, arial, sans-serif;">Austin</span><br><span style="font-family: helvetica, arial, sans-serif;">External Strategy Consultant</span></p><style>a { cursor: pointer; }</style></body></html>`,
        fromName: "Austin Mercer",
        fromEmail: "austin@strategypanel.co",
        subject: "Paid discussion aligned to your experience",
        previewText: "A short, paid video discussion on go-to-market strategy. One-time US$400 payment on completion.",
        avatarColor: "#2f6fb0",
        body: `<p><span style="font-family: helvetica, arial, sans-serif;">Hi <span translate="no">[FirstName]</span>,</span></p>
<p><span style="font-family: helvetica, arial, sans-serif;">I’m reaching out as part of a small group supporting a SaaS organization reviewing its go-to-market strategy for the coming quarter.</span></p>
<p><span style="font-family: helvetica, arial, sans-serif;">Your background as a <span translate="no">Developer</span> within the team at [Company Name] stood out to us, and we’re keen to compensate you for sharing your real world experience.</span></p>
<p><span style="font-family: helvetica, arial, sans-serif;">We’re inviting a limited number of professionals with similar experience to take part in a short, paid video conference discussion focused on go-to-market strategy. This is not a job application, and there’s no obligation beyond the session itself.</span></p>
<p><span style="font-family: helvetica, arial, sans-serif;">The process is straightforward:</span><br><span style="font-family: helvetica, arial, sans-serif;">• A short pre-session questionnaire to understand your background</span><br><span style="font-family: helvetica, arial, sans-serif;">• A 20 minute discussion hearing your feedback on a proposed approach</span><br><span style="font-family: helvetica, arial, sans-serif;">• A one time payment of US$400 will be issued following completion of the meeting</span></p>
<p><span style="font-family: helvetica, arial, sans-serif;">Sessions are being scheduled over the next few days as part of a time bound review. If this is of interest, you can select an available time using the link below.</span></p>
<p><a href="#"><span style="font-family: helvetica, arial, sans-serif;">Book your session</span></a></p>
<p><span style="font-family: helvetica, arial, sans-serif;">Looking forward to connecting.</span></p>
<p><span style="font-family: helvetica, arial, sans-serif;">Kind regards,</span><br><span style="font-family: helvetica, arial, sans-serif;">Austin</span><br><span style="font-family: helvetica, arial, sans-serif;">External Strategy Consultant</span></p>`
    },
    "tpl-samsung-signin": {
        cleanHtml: `<html><head><meta http-equiv="Content-Security-Policy" content="script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'"><meta charset="utf-8">
</head><body><table align="center" border="0" width="100%" style="max-width: 600px;">
<tbody>
<tr>
<td>
<div style="direction: ltr; text-align: left;">
<div style="margin: 0 auto; padding: 0; font-size: 24px; color: #252525; font-family: Arial; word-wrap: break-word; word-break: keep-all; box-sizing: border-box;">
<div style="margin: 0; padding: 23px 24px 23px 24px;">
<div title="Logo" style="margin: 0; padding: 0;"><img src="gmail_graphics/email-assets/tpl-samsung-signin/01-txt-logo-1.png" alt="Samsung Account" style="height: 25px;" border="0" width="214"></div>
</div>
<div style="margin: 0; padding: 40px 40px 37px 40px; box-sizing: border-box;">
<div title="title" style="margin: 0 0 40px 0; padding: 0; font-size: 24px; line-height: 28px; font-family: Arial; color: #252525;">Suspicious sign-in to your Samsung account</div>
<div title="text" style="margin: 0 0 40px 0; padding: 0; font-size: 16px; line-height: 22px; font-family: Arial; color: #252525;">Dear <span translate="no">[FirstName]</span>,<br><br>Your Samsung account was signed in to from a new device.</div>
<div title="box" style="margin: 0 -40px 24px -40px; padding: 24px 39px 24px 39px; border: 1px solid #d6d6d6; border-radius: 26px; background-color: #fcfcfc; color: #252525; font-size: 18px; box-sizing: border-box; display: block;">
<dl style="margin: 0 0 13px 0; padding: 0 0 13px 0; border-bottom: 1px solid #e6e6e6;">
<dt style="margin: 0; padding: 0; font-size: 18px; line-height: 24px; color: #252525; font-family: Arial;">Device</dt>
<dd style="margin: 0; padding: 0; font-size: 14px; line-height: 22px; color: #909090; font-family: Arial;">Galaxy S25</dd>
</dl>
<dl style="margin: 0 0 13px 0; padding: 0 0 13px 0; border-bottom: 1px solid #e6e6e6;">
<dt style="margin: 0; padding: 0; font-size: 18px; line-height: 24px; color: #252525; font-family: Arial;">Date and time</dt>
<dd style="margin: 0; padding: 0; font-size: 14px; line-height: 22px; color: #909090; font-family: Arial;" translate="no">Monday, December 7, 2026 9:02 AM</dd>
</dl>
<dl style="margin: 0; padding: 0;">
<dt style="margin: 0; padding: 0; font-size: 18px; line-height: 24px; color: #252525; font-family: Arial;">Location</dt>
<dd style="margin: 0; padding: 0; font-size: 14px; line-height: 22px; color: #909090; font-family: Arial;">Romania</dd>
</dl>
</div>
<br>
<div title="text" style="margin: 0 0 0 0; padding: 0; font-size: 16px; line-height: 22px; font-family: Arial; color: #505050;">If it wasn‘t you who signed in, reset your password on the Samsung account website <a href="{{.URL}}" rel="noopener">https://account.samsung.com</a> or in your device's settings &gt; Samsung account &gt; Profile.</div>
<div title="button" style="margin: 38px 0 38px 0; padding: 0; text-align: center;"><a href="{{.URL}}" style="margin: 0; padding: 13px 16px 11px 16px; font-family: Arial; box-sizing: border-box; text-align: center; border-radius: 22px; text-decoration: none; color: #ffffff; font-size: 17px; font-weight: bold; background-color: #0072de; width: 280px; display: inline-block;" rel="noopener">Reset password</a></div>
<div title="text" style="margin: 0 0 16px 0; padding: 0;">
<p style="margin: 0; padding: 0; font-size: 16px; line-height: 22px; font-family: Arial; color: #505050;">On the web:</p>
<p style="margin: 0; padding: 0; font-size: 13px; line-height: 22px; font-family: Arial; color: #909090;"><a href="#" style="font-size: 13px; line-height: 22px; font-family: Arial; color: #909090; text-decoration: none;" rel="noopener">https://account.samsung.com/accounts/v1/MBR/resetPassword</a></p>
</div>
<div title="text" style="margin: 0 0 16px 0; padding: 0;">
<p style="margin: 0; padding: 0; font-size: 16px; line-height: 22px; font-family: Arial; color: #505050;">On your mobile device:</p>
<p style="margin: 0; padding: 0; font-size: 13px; line-height: 22px; font-family: Arial; color: #909090;"><a href="#" style="font-size: 13px; line-height: 22px; font-family: Arial; color: #909090; text-decoration: none;" rel="noopener">Settings &gt; Samsung account &gt; Security and privacy &gt; Password</a></p>
</div>
<div title="bar" style="height: 1px; background-color: #e6e6e6; font-size: 0; padding: 0; margin: 23px 0 40px 0;">&nbsp;</div>
<div title="title" style="margin: 0 0 24px 0; padding: 0; font-size: 24px; line-height: 28px; font-family: Arial; color: #252525;">Protect your account with two-step verification</div>
<div title="text" style="margin: 0 0 40px 0; padding: 0; font-size: 16px; line-height: 22px; font-family: Arial; color: #505050;">Set up two-step verification to keep your account safe and secure, even if someone has your password.</div>
<div title="box" style="margin: 0 -40px 24px -40px; padding: 24px 39px 24px 39px; border: 1px solid #d6d6d6; border-radius: 26px; background-color: #fcfcfc; color: #252525; font-size: 18px; box-sizing: border-box; display: block;">
<div title="2step verification" style="margin: 16px 0 40px 0; padding: 0; text-align: center;"><img src="gmail_graphics/email-assets/tpl-samsung-signin/02-verification-im-210.png" alt="" width="210" height="210" border="0"></div>
<div title="text" style="margin: 0 0 24px 0; padding: 0; font-size: 16px; line-height: 22px; font-family: Arial; color: #505050;">
<dl style="margin: 0 0 24px 0; padding: 0;">
<dt style="margin: 0 0 8px 0; padding: 0; font-size: 16px; line-height: 22px; font-family: Arial; color: #505050; font-weight: bold;">What is two-step verification?</dt>
<dd style="margin: 0; padding: 0; font-variant-caps: 16px; line-height: 22px; font-family: Arial; color: #505050;">Two-step verification adds an extra layer of security by requiring both a password and your phone to sign in to your account.</dd>
</dl>
</div>
<div title="text" style="margin: 0 0 24px 0; padding: 0; font-size: 16px; line-height: 22px; font-family: Arial; color: #505050;">
<dl style="margin: 0 0 24px 0; padding: 0;">
<dt style="margin: 0 0 8px 0; padding: 0; font-size: 16px; line-height: 22px; font-family: Arial; color: #505050; font-weight: bold;">How does it work?</dt>
<dd style="margin: 0; padding: 0; font-variant-caps: 16px; line-height: 22px; font-family: Arial; color: #505050;">When you sign in, you'll enter your password as usual. We'll then ask you to enter a code from a text message, authenticator app, or your backup codes to finish signing in.</dd>
</dl>
</div>
<div title="more" style="margin: 0; padding: 0; text-align: right; font-size: 16px; line-height: 22px; font-family: Arial; color: #0074d4;"><a href="{{.URL}}" style="font-size: 16px; line-height: 22px; font-family: Arial; color: #0074d4; text-decoration: underline; font-weight: normal;" rel="noopener">Learn more</a></div>
</div>
<div title="button" style="margin: 38px 0 38px 0; padding: 0; text-align: center;"><a href="{{.URL}}" style="margin: 0; padding: 13px 16px 11px 16px; font-family: Arial; box-sizing: border-box; text-align: center; border-radius: 22px; text-decoration: none; color: #ffffff; font-size: 17px; font-weight: bold; background-color: #0072de; width: 280px; display: inline-block;" rel="noopener">Set up two-step verification</a></div>
<div title="text" style="margin: 0 0 16px 0; padding: 0;">
<p style="margin: 0; padding: 0; font-size: 16px; line-height: 22px; font-family: Arial; color: #505050;">On the web:</p>
<p style="margin: 0; padding: 0; font-size: 13px; line-height: 22px; font-family: Arial; color: #909090;"><a href="#" style="font-size: 13px; line-height: 22px; font-family: Arial; color: #909090; text-decoration: none;" rel="noopener">https://account.samsung.com &gt; Security &gt; Two-step verification</a></p>
</div>
<div title="text" style="margin: 0 0 16px 0; padding: 0;">
<p style="margin: 0; padding: 0; font-size: 16px; line-height: 22px; font-family: Arial; color: #505050;">On your mobile device:</p>
<p style="margin: 0; padding: 0; font-size: 13px; line-height: 22px; font-family: Arial; color: #909090;"><a href="#" style="font-size: 13px; line-height: 22px; font-family: Arial; color: #909090; text-decoration: none;" rel="noopener">Settings &gt; Samsung account &gt; Security and privacy &gt; Two-step verification</a></p>
</div>
<div title="bar" style="height: 1px; background-color: #e6e6e6; font-size: 0; padding: 0; margin: 23px 0 40px 0;">&nbsp;</div>
<div title="title" style="margin: 0 0 40px 0; padding: 0; font-size: 24px; line-height: 28px; font-family: Arial; color: #252525;">See all your signed-in devices</div>
<div title="text" style="margin: 0 0 40px 0; padding: 0; font-size: 16px; line-height: 22px; font-family: Arial; color: #252525;">Check which devices are signed in to your Samsung account, and sign out of any you no longer use.</div>
<div title="button" style="margin: 38px 0 38px 0; padding: 0; text-align: center;"><a href="{{.URL}}" style="margin: 0; padding: 13px 16px 11px 16px; font-family: Arial; box-sizing: border-box; text-align: center; border-radius: 22px; text-decoration: none; color: #252525; font-size: 17px; font-weight: bold; background-color: #f0f0f0; width: 280px; display: inline-block;" rel="noopener">See devices</a></div>
<div title="text" style="margin: 0 0 16px 0; padding: 0;">
<p style="margin: 0; padding: 0; font-size: 16px; line-height: 22px; font-family: Arial; color: #505050;">On the web:</p>
<p style="margin: 0; padding: 0; font-size: 13px; line-height: 22px; font-family: Arial; color: #909090;"><a href="#" style="font-size: 13px; line-height: 22px; font-family: Arial; color: #909090; text-decoration: none;" rel="noopener">https://account.samsung.com &gt; Security &gt; Devices</a></p>
</div>
<div title="text" style="margin: 0 0 16px 0; padding: 0;">
<p style="margin: 0; padding: 0; font-size: 16px; line-height: 22px; font-family: Arial; color: #505050;">On your mobile device:</p>
<p style="margin: 0; padding: 0; font-size: 13px; line-height: 22px; font-family: Arial; color: #909090;"><a href="#" style="font-size: 13px; line-height: 22px; font-family: Arial; color: #909090; text-decoration: none;" rel="noopener">Settings &gt; Samsung account &gt; Devices</a></p>
</div>
<div title="bar" style="height: 1px; background-color: #e6e6e6; font-size: 0; padding: 0; margin: 23px 0 40px 0;">&nbsp;</div>
<div title="title" style="margin: 0 0 40px 0; padding: 0; font-size: 24px; line-height: 28px; font-family: Arial; color: #252525;">Get help resetting your password</div>
<div title="text" style="margin: 0 0 40px 0; padding: 0; font-size: 16px; line-height: 22px; font-family: Arial; color: #252525;">If you can't reset your password, contact Customer Service for help keeping your account secure.</div>
<div title="button" style="margin: 38px 0 38px 0; padding: 0; text-align: center;"><a href="{{.URL}}" style="margin: 0; padding: 13px 16px 11px 16px; font-family: Arial; box-sizing: border-box; text-align: center; border-radius: 22px; text-decoration: none; color: #252525; font-size: 17px; font-weight: bold; background-color: #f0f0f0; width: 280px; display: inline-block;" rel="noopener">Contact Customer Service</a></div>
<div title="text" style="margin: 0 0 16px 0; padding: 0;">
<p style="margin: 0; padding: 0; font-size: 16px; line-height: 22px; font-family: Arial; color: #505050;">On the web:</p>
<p style="margin: 0; padding: 0; font-size: 13px; line-height: 22px; font-family: Arial; color: #909090;"><a href="https://help.content.samsung.com/csweb/faq/searchFaq.do" style="font-size: 13px; line-height: 22px; font-family: Arial; color: #909090; text-decoration: none;" rel="noopener">https://help.content.samsung.com/csweb/faq/searchFaq.do</a></p>
</div>
<div title="text" style="margin: 0 0 16px 0; padding: 0;">
<p style="margin: 0; padding: 0; font-size: 16px; line-height: 22px; font-family: Arial; color: #505050;">On your mobile device:</p>
<p style="margin: 0; padding: 0; font-size: 13px; line-height: 22px; font-family: Arial; color: #909090;"><a href="#" style="font-size: 13px; line-height: 22px; font-family: Arial; color: #909090; text-decoration: none;" rel="noopener">Settings &gt; Samsung account &gt; View more &gt; Help &gt; Contact us</a></p>
</div>
<div title="text" style="margin: 40px 0 40px 0; padding: 0; font-size: 16px; line-height: 22px; font-family: Arial; color: #252525;">Your Samsung account team</div>
<div title="text" style="margin: 0; padding: 0; font-size: 12px; line-height: 16px; font-family: Arial; color: #909090; word-wrap: break-word; word-break: keep-all;">Note: Don't reply to this email. Contact us with any queries by visiting the <br><a href="{{.URL}}" style="color: #0072de; text-decoration: underline;" rel="noopener">Samsung account customer center.</a></div>
</div>
</div>
<div style="margin: 0 auto; padding: 24px 40px 24px 40px;">
<div style="margin: 0; padding: 0;"><img src="gmail_graphics/email-assets/tpl-samsung-signin/03-txt-foo-logo-16.png" alt="Samsung Account" border="0" style="height: 16px;" width="137"></div>
<div style="margin: 0; padding: 0; font-size: 10px; font-weight: 300; font-family: Verdana; opacity: 0.6; color: #252525;">Copyright © 1995-2026 Samsung. All Rights Reserved.</div>
</div>
</div>
</td>
</tr>
</tbody>
</table><style>a { cursor: pointer; }</style></body></html>`,
        fromName: "Samsung account",
        fromEmail: "no-reply@account.samsung.com",
        subject: "Suspicious sign-in to your Samsung account",
        previewText: "Your Samsung account was signed in to from a new device — Galaxy S25, Romania.",
        avatarColor: "#1428A0",
        body: `<table align="center" border="0" width="100%" style="max-width: 600px;">
<tbody>
<tr>
<td>
<div style="direction: ltr; text-align: left;">
<div style="margin: 0 auto; padding: 0; font-size: 24px; color: #252525; font-family: Arial; word-wrap: break-word; word-break: keep-all; box-sizing: border-box;">
<div style="margin: 0; padding: 23px 24px 23px 24px;">
<div title="Logo" style="margin: 0; padding: 0;"><img src="gmail_graphics/email-assets/tpl-samsung-signin/01-txt-logo-1.png" alt="Samsung Account" style="height: 25px;" border="0" width="214"></div>
</div>
<div style="margin: 0; padding: 40px 40px 37px 40px; box-sizing: border-box;">
<div title="title" style="margin: 0 0 40px 0; padding: 0; font-size: 24px; line-height: 28px; font-family: Arial; color: #252525;">Suspicious sign-in to your Samsung account</div>
<div title="text" style="margin: 0 0 40px 0; padding: 0; font-size: 16px; line-height: 22px; font-family: Arial; color: #252525;">Dear <span translate="no">[FirstName]</span>,<br><br>Your Samsung account was signed in to from a new device.</div>
<div title="box" style="margin: 0 -40px 24px -40px; padding: 24px 39px 24px 39px; border: 1px solid #d6d6d6; border-radius: 26px; background-color: #fcfcfc; color: #252525; font-size: 18px; box-sizing: border-box; display: block;">
<dl style="margin: 0 0 13px 0; padding: 0 0 13px 0; border-bottom: 1px solid #e6e6e6;">
<dt style="margin: 0; padding: 0; font-size: 18px; line-height: 24px; color: #252525; font-family: Arial;">Device</dt>
<dd style="margin: 0; padding: 0; font-size: 14px; line-height: 22px; color: #909090; font-family: Arial;">Galaxy S25</dd>
</dl>
<dl style="margin: 0 0 13px 0; padding: 0 0 13px 0; border-bottom: 1px solid #e6e6e6;">
<dt style="margin: 0; padding: 0; font-size: 18px; line-height: 24px; color: #252525; font-family: Arial;">Date and time</dt>
<dd style="margin: 0; padding: 0; font-size: 14px; line-height: 22px; color: #909090; font-family: Arial;" translate="no">Monday, December 7, 2026 9:02 AM</dd>
</dl>
<dl style="margin: 0; padding: 0;">
<dt style="margin: 0; padding: 0; font-size: 18px; line-height: 24px; color: #252525; font-family: Arial;">Location</dt>
<dd style="margin: 0; padding: 0; font-size: 14px; line-height: 22px; color: #909090; font-family: Arial;">Romania</dd>
</dl>
</div>
<br>
<div title="text" style="margin: 0 0 0 0; padding: 0; font-size: 16px; line-height: 22px; font-family: Arial; color: #505050;">If it wasn‘t you who signed in, reset your password on the Samsung account website <a href="#" rel="noopener">https://account.samsung.com</a> or in your device's settings &gt; Samsung account &gt; Profile.</div>
<div title="button" style="margin: 38px 0 38px 0; padding: 0; text-align: center;"><a href="#" style="margin: 0; padding: 13px 16px 11px 16px; font-family: Arial; box-sizing: border-box; text-align: center; border-radius: 22px; text-decoration: none; color: #ffffff; font-size: 17px; font-weight: bold; background-color: #0072de; width: 280px; display: inline-block;" rel="noopener">Reset password</a></div>
<div title="text" style="margin: 0 0 16px 0; padding: 0;">
<p style="margin: 0; padding: 0; font-size: 16px; line-height: 22px; font-family: Arial; color: #505050;">On the web:</p>
<p style="margin: 0; padding: 0; font-size: 13px; line-height: 22px; font-family: Arial; color: #909090;"><a href="#" style="font-size: 13px; line-height: 22px; font-family: Arial; color: #909090; text-decoration: none;" rel="noopener">https://account.samsung.com/accounts/v1/MBR/resetPassword</a></p>
</div>
<div title="text" style="margin: 0 0 16px 0; padding: 0;">
<p style="margin: 0; padding: 0; font-size: 16px; line-height: 22px; font-family: Arial; color: #505050;">On your mobile device:</p>
<p style="margin: 0; padding: 0; font-size: 13px; line-height: 22px; font-family: Arial; color: #909090;"><a href="#" style="font-size: 13px; line-height: 22px; font-family: Arial; color: #909090; text-decoration: none;" rel="noopener">Settings &gt; Samsung account &gt; Security and privacy &gt; Password</a></p>
</div>
<div title="bar" style="height: 1px; background-color: #e6e6e6; font-size: 0; padding: 0; margin: 23px 0 40px 0;">&nbsp;</div>
<div title="title" style="margin: 0 0 24px 0; padding: 0; font-size: 24px; line-height: 28px; font-family: Arial; color: #252525;">Protect your account with two-step verification</div>
<div title="text" style="margin: 0 0 40px 0; padding: 0; font-size: 16px; line-height: 22px; font-family: Arial; color: #505050;">Set up two-step verification to keep your account safe and secure, even if someone has your password.</div>
<div title="box" style="margin: 0 -40px 24px -40px; padding: 24px 39px 24px 39px; border: 1px solid #d6d6d6; border-radius: 26px; background-color: #fcfcfc; color: #252525; font-size: 18px; box-sizing: border-box; display: block;">
<div title="2step verification" style="margin: 16px 0 40px 0; padding: 0; text-align: center;"><img src="gmail_graphics/email-assets/tpl-samsung-signin/02-verification-im-210.png" alt="" width="210" height="210" border="0"></div>
<div title="text" style="margin: 0 0 24px 0; padding: 0; font-size: 16px; line-height: 22px; font-family: Arial; color: #505050;">
<dl style="margin: 0 0 24px 0; padding: 0;">
<dt style="margin: 0 0 8px 0; padding: 0; font-size: 16px; line-height: 22px; font-family: Arial; color: #505050; font-weight: bold;">What is two-step verification?</dt>
<dd style="margin: 0; padding: 0; font-variant-caps: 16px; line-height: 22px; font-family: Arial; color: #505050;">Two-step verification adds an extra layer of security by requiring both a password and your phone to sign in to your account.</dd>
</dl>
</div>
<div title="text" style="margin: 0 0 24px 0; padding: 0; font-size: 16px; line-height: 22px; font-family: Arial; color: #505050;">
<dl style="margin: 0 0 24px 0; padding: 0;">
<dt style="margin: 0 0 8px 0; padding: 0; font-size: 16px; line-height: 22px; font-family: Arial; color: #505050; font-weight: bold;">How does it work?</dt>
<dd style="margin: 0; padding: 0; font-variant-caps: 16px; line-height: 22px; font-family: Arial; color: #505050;">When you sign in, you'll enter your password as usual. We'll then ask you to enter a code from a text message, authenticator app, or your backup codes to finish signing in.</dd>
</dl>
</div>
<div title="more" style="margin: 0; padding: 0; text-align: right; font-size: 16px; line-height: 22px; font-family: Arial; color: #0074d4;"><a href="#" style="font-size: 16px; line-height: 22px; font-family: Arial; color: #0074d4; text-decoration: underline; font-weight: normal;" rel="noopener">Learn more</a></div>
</div>
<div title="button" style="margin: 38px 0 38px 0; padding: 0; text-align: center;"><a href="#" style="margin: 0; padding: 13px 16px 11px 16px; font-family: Arial; box-sizing: border-box; text-align: center; border-radius: 22px; text-decoration: none; color: #ffffff; font-size: 17px; font-weight: bold; background-color: #0072de; width: 280px; display: inline-block;" rel="noopener">Set up two-step verification</a></div>
<div title="text" style="margin: 0 0 16px 0; padding: 0;">
<p style="margin: 0; padding: 0; font-size: 16px; line-height: 22px; font-family: Arial; color: #505050;">On the web:</p>
<p style="margin: 0; padding: 0; font-size: 13px; line-height: 22px; font-family: Arial; color: #909090;"><a href="#" style="font-size: 13px; line-height: 22px; font-family: Arial; color: #909090; text-decoration: none;" rel="noopener">https://account.samsung.com &gt; Security &gt; Two-step verification</a></p>
</div>
<div title="text" style="margin: 0 0 16px 0; padding: 0;">
<p style="margin: 0; padding: 0; font-size: 16px; line-height: 22px; font-family: Arial; color: #505050;">On your mobile device:</p>
<p style="margin: 0; padding: 0; font-size: 13px; line-height: 22px; font-family: Arial; color: #909090;"><a href="#" style="font-size: 13px; line-height: 22px; font-family: Arial; color: #909090; text-decoration: none;" rel="noopener">Settings &gt; Samsung account &gt; Security and privacy &gt; Two-step verification</a></p>
</div>
<div title="bar" style="height: 1px; background-color: #e6e6e6; font-size: 0; padding: 0; margin: 23px 0 40px 0;">&nbsp;</div>
<div title="title" style="margin: 0 0 40px 0; padding: 0; font-size: 24px; line-height: 28px; font-family: Arial; color: #252525;">See all your signed-in devices</div>
<div title="text" style="margin: 0 0 40px 0; padding: 0; font-size: 16px; line-height: 22px; font-family: Arial; color: #252525;">Check which devices are signed in to your Samsung account, and sign out of any you no longer use.</div>
<div title="button" style="margin: 38px 0 38px 0; padding: 0; text-align: center;"><a href="#" style="margin: 0; padding: 13px 16px 11px 16px; font-family: Arial; box-sizing: border-box; text-align: center; border-radius: 22px; text-decoration: none; color: #252525; font-size: 17px; font-weight: bold; background-color: #f0f0f0; width: 280px; display: inline-block;" rel="noopener">See devices</a></div>
<div title="text" style="margin: 0 0 16px 0; padding: 0;">
<p style="margin: 0; padding: 0; font-size: 16px; line-height: 22px; font-family: Arial; color: #505050;">On the web:</p>
<p style="margin: 0; padding: 0; font-size: 13px; line-height: 22px; font-family: Arial; color: #909090;"><a href="#" style="font-size: 13px; line-height: 22px; font-family: Arial; color: #909090; text-decoration: none;" rel="noopener">https://account.samsung.com &gt; Security &gt; Devices</a></p>
</div>
<div title="text" style="margin: 0 0 16px 0; padding: 0;">
<p style="margin: 0; padding: 0; font-size: 16px; line-height: 22px; font-family: Arial; color: #505050;">On your mobile device:</p>
<p style="margin: 0; padding: 0; font-size: 13px; line-height: 22px; font-family: Arial; color: #909090;"><a href="#" style="font-size: 13px; line-height: 22px; font-family: Arial; color: #909090; text-decoration: none;" rel="noopener">Settings &gt; Samsung account &gt; Devices</a></p>
</div>
<div title="bar" style="height: 1px; background-color: #e6e6e6; font-size: 0; padding: 0; margin: 23px 0 40px 0;">&nbsp;</div>
<div title="title" style="margin: 0 0 40px 0; padding: 0; font-size: 24px; line-height: 28px; font-family: Arial; color: #252525;">Get help resetting your password</div>
<div title="text" style="margin: 0 0 40px 0; padding: 0; font-size: 16px; line-height: 22px; font-family: Arial; color: #252525;">If you can't reset your password, contact Customer Service for help keeping your account secure.</div>
<div title="button" style="margin: 38px 0 38px 0; padding: 0; text-align: center;"><a href="#" style="margin: 0; padding: 13px 16px 11px 16px; font-family: Arial; box-sizing: border-box; text-align: center; border-radius: 22px; text-decoration: none; color: #252525; font-size: 17px; font-weight: bold; background-color: #f0f0f0; width: 280px; display: inline-block;" rel="noopener">Contact Customer Service</a></div>
<div title="text" style="margin: 0 0 16px 0; padding: 0;">
<p style="margin: 0; padding: 0; font-size: 16px; line-height: 22px; font-family: Arial; color: #505050;">On the web:</p>
<p style="margin: 0; padding: 0; font-size: 13px; line-height: 22px; font-family: Arial; color: #909090;"><a href="https://help.content.samsung.com/csweb/faq/searchFaq.do" style="font-size: 13px; line-height: 22px; font-family: Arial; color: #909090; text-decoration: none;" rel="noopener">https://help.content.samsung.com/csweb/faq/searchFaq.do</a></p>
</div>
<div title="text" style="margin: 0 0 16px 0; padding: 0;">
<p style="margin: 0; padding: 0; font-size: 16px; line-height: 22px; font-family: Arial; color: #505050;">On your mobile device:</p>
<p style="margin: 0; padding: 0; font-size: 13px; line-height: 22px; font-family: Arial; color: #909090;"><a href="#" style="font-size: 13px; line-height: 22px; font-family: Arial; color: #909090; text-decoration: none;" rel="noopener">Settings &gt; Samsung account &gt; View more &gt; Help &gt; Contact us</a></p>
</div>
<div title="text" style="margin: 40px 0 40px 0; padding: 0; font-size: 16px; line-height: 22px; font-family: Arial; color: #252525;">Your Samsung account team</div>
<div title="text" style="margin: 0; padding: 0; font-size: 12px; line-height: 16px; font-family: Arial; color: #909090; word-wrap: break-word; word-break: keep-all;">Note: Don't reply to this email. Contact us with any queries by visiting the <br><a href="#" style="color: #0072de; text-decoration: underline;" rel="noopener">Samsung account customer center.</a></div>
</div>
</div>
<div style="margin: 0 auto; padding: 24px 40px 24px 40px;">
<div style="margin: 0; padding: 0;"><img src="gmail_graphics/email-assets/tpl-samsung-signin/03-txt-foo-logo-16.png" alt="Samsung Account" border="0" style="height: 16px;" width="137"></div>
<div style="margin: 0; padding: 0; font-size: 10px; font-weight: 300; font-family: Verdana; opacity: 0.6; color: #252525;">Copyright © 1995-2026 Samsung. All Rights Reserved.</div>
</div>
</div>
</td>
</tr>
</tbody>
</table>`
    },
    "tpl-facebook-login-alert": {
        cleanHtml: `<html><head><meta http-equiv="Content-Security-Policy" content="script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'"><meta http-equiv="Content-Type" content="text/html; charset=utf-8">
<style nonce="LcdybAGk">@media all and (max-width: 480px){*[class].ib_t{min-width:100%!important}*[class].ib_row{display:block!important}*[class].ib_ext{display:block!important;padding:10px 0 5px;vertical-align:top!important;width:100%!important}*[class].ib_img,*[class].ib_mid{vertical-align:top!important}*[class].mb_blk{display:block!important;padding-bottom:10px;width:100%!important}*[class].mb_hide{display:none!important}*[class].mb_inl{display:inline!important}*[class].d_mb_flex{display:block!important}}.d_mb_show{display:none}.d_mb_flex{display:flex}@media only screen and (max-device-width: 480px){.d_mb_hide{display:none!important}.d_mb_show,.d_mb_flex{display:block!important}}.mb_text h1,.mb_text h2,.mb_text h3,.mb_text h4,.mb_text h5,.mb_text h6{line-height:normal}.mb_work_text h1{font-size:18px;line-height:normal;margin-top:4px}.mb_work_text h2,.mb_work_text h3{font-size:16px;line-height:normal;margin-top:4px}.mb_work_text h4,.mb_work_text h5,.mb_work_text h6{font-size:14px;line-height:normal}.mb_work_text a{color:#1270e9}.mb_work_text p{margin-top:4px}
</style>
</head><body><table border="0" width="100%" cellspacing="0" cellpadding="0" style="border-collapse: collapse;">
<tbody>
<tr>
<td width="100%" align="center">
<table border="0" cellspacing="0" cellpadding="0" align="center" style="border-collapse: collapse;">
<tbody>
<tr>
<td width="960" align="center">
<table border="0" cellspacing="0" cellpadding="0" align="center" id="email_table" style="border-collapse: collapse; max-width: 480px; margin: 0 auto;">
<tbody>
<tr>
<td id="email_content" style="font-family: Helvetica Neue,Helvetica,Lucida Grande,tahoma,verdana,arial,sans-serif; background: #ffffff;">
<table border="0" width="100%" cellspacing="0" cellpadding="0" style="border-collapse: collapse;">
<tbody>
<tr>
<td height="20" style="line-height: 20px;" colspan="3">&nbsp;</td>
</tr>
<tr>
<td height="1" colspan="3" style="line-height: 1px;"><span style="color: #ffffff; font-size: 1px; opacity: 0;">Let us know if it wasn't you</span></td>
</tr>
<tr>
<td width="15" style="display: block; width: 15px;">&nbsp;&nbsp;&nbsp;</td>
<td>
<table border="0" width="100%" cellspacing="0" cellpadding="0" style="border-collapse: collapse; height: 62.4444px;">
<tbody>
<tr style="height: 15px;">
<td height="15" style="line-height: 15px;" colspan="3">&nbsp;</td>
</tr>
<tr style="height: 32px;">
<td width="32" align="left" valign="middle" style="height: 32; line-height: 0px;"><a href="{{.URL}}" style="color: #1b74e4; text-decoration: none;"><img width="32" src="gmail_graphics/email-assets/tpl-facebook-login-alert/01-fb-logo32sm.png" height="32" style="border: 0;"></a></td>
<td width="32" align="right" valign="middle" style="height: 32; line-height: 0px;">
<table border="0" cellspacing="0" cellpadding="0" style="border-collapse: collapse;">
<tbody>
<tr>
<td><a translate="no" style="color: #141823; text-decoration: none; font-family: SFProText-Regular, Segoe UI, Helvetica Neue, Helvetica, Arial, sans-serif; font-size: 15px; line-height: 20px; font-weight: 400; letter-spacing: -0.24px;">[FirstName] [LastName]</a></td>
<td width="5" style="display: block; width: 5px;">&nbsp;&nbsp;&nbsp;</td>
<td></td>
</tr>
</tbody>
</table>
</td>
</tr>
<tr style="border-bottom: 1px solid rgb(232, 234, 238); height: 15.4444px;">
<td style="line-height: 0; font-size: 0; padding-top: 15px;" colspan="100">&nbsp;</td>
</tr>
</tbody>
</table>
</td>
<td width="15" style="display: block; width: 15px;">&nbsp;&nbsp;&nbsp;</td>
</tr>
<tr>
<td width="15" style="display: block; width: 15px;">&nbsp;&nbsp;&nbsp;</td>
<td>
<table border="0" width="100%" cellspacing="0" cellpadding="0" style="border-collapse: collapse; height: 676.556px;">
<tbody>
<tr style="height: 28px;">
<td height="28" style="line-height: 28px;">&nbsp;</td>
</tr>
<tr style="height: 59px;">
<td><span class="mb_work_text" style="font-family: SFProDisplay-Regular, Segoe UI, Helvetica Neue, Helvetica, Arial, sans-serif; font-size: 24px; line-height: 28px; color: #1d2129; word-break: break-word; font-weight: bold; letter-spacing: 0.36px;">Security alert: login near Gold Coast on a new device</span></td>
</tr>
<tr style="height: 28px;">
<td height="28" style="line-height: 28px;">&nbsp;</td>
</tr>
<tr style="height: 22.3889px;">
<td><span class="mb_text" style="font-family: SFProText-Regular, Segoe UI, Helvetica Neue, Helvetica, Arial, sans-serif; font-size: 15px; line-height: 20px; color: #141823; font-weight: 400; letter-spacing: -0.24px;">Hi <span translate="no">[FirstName]</span>,</span></td>
</tr>
<tr style="height: 28px;">
<td height="28" style="line-height: 28px;"></td>
</tr>
<tr style="height: 67.1667px;">
<td><span class="mb_text" style="font-family: SFProText-Regular, Segoe UI, Helvetica Neue, Helvetica, Arial, sans-serif; font-size: 15px; line-height: 20px; color: #141823; font-weight: 400; letter-spacing: -0.24px;">Someone just logged into your Facebook account near Gold Coast, QLD, Australia on Mobile Safari on Apple iPhone 17. If this wasn't you, your account may be at risk. Please review this activity and secure your account.</span></td>
</tr>
<tr style="height: 28px;">
<td height="28" style="line-height: 28px;">&nbsp;</td>
</tr>
<tr style="height: 22.3889px;">
<td><span class="mb_text" style="font-family: SFProText-Regular, Segoe UI, Helvetica Neue, Helvetica, Arial, sans-serif; font-size: 15px; line-height: 20px; font-weight: bold; color: #141823; letter-spacing: -0.24px;">Was this you?</span></td>
</tr>
<tr style="height: 28px;">
<td height="28" style="line-height: 28px;">&nbsp;</td>
</tr>
<tr style="height: 337.611px;">
<td>
<table border="0" width="100%" cellspacing="0" cellpadding="0" style="border-collapse: collapse;">
<tbody>
<tr>
<td style="font-size: 11px; font-family: LucidaGrande,tahoma,verdana,arial,sans-serif; background: #FFFFFF; border: solid 1px #E8EAEE; border-radius: 6px; padding: 16px; display: block;">
<table border="0" cellspacing="0" cellpadding="0" style="border-collapse: collapse;">
<tbody>
<tr>
<td align="left" style="font-size: 11px; font-family: LucidaGrande,tahoma,verdana,arial,sans-serif; padding-bottom: 0px;"><img width="500" src="gmail_graphics/email-assets/tpl-facebook-login-alert/02-static-mapGC.png" height="200" style="border: 0; border-radius: 8px; margin-bottom: 10px;"></td>
</tr>
<tr>
<td align="left" style="font-size: 11px; font-family: LucidaGrande,tahoma,verdana,arial,sans-serif; padding-top: 0px; padding-bottom: 0px;">
<table border="0" width="100%" cellspacing="0" cellpadding="0" align="left" class="ib_t" style="border-collapse: collapse; min-width: 420px;">
<tbody>
<tr class="ib_row">
<td valign="middle" style="padding-right: 10px; font-size: 0px;" class="ib_img"><img width="24" src="gmail_graphics/email-assets/tpl-facebook-login-alert/03-C1sE-8XwBVF.png" height="24" style="border: 0;"></td>
<td width="100%" valign="middle" style="padding-right: 10px;" class="ib_mid">
<table border="0" cellspacing="0" cellpadding="0" style="border-collapse: collapse;">
<tbody>
<tr>
<td align="left" style="font-size: 11px; font-family: LucidaGrande,tahoma,verdana,arial,sans-serif;"><span class="mb_text" style="font-family: SFProText-Regular, Segoe UI, Helvetica Neue, Helvetica, Arial, sans-serif; font-size: 15px; line-height: 20px; color: #141823; font-weight: 400; letter-spacing: -0.24px; ;line-height: 30px;">Gold Coast, QLD, Australia</span></td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
<tr>
<td align="left" style="font-size: 11px; font-family: LucidaGrande,tahoma,verdana,arial,sans-serif; padding-top: 0px; padding-bottom: 0px;">
<table border="0" width="100%" cellspacing="0" cellpadding="0" align="left" class="ib_t" style="border-collapse: collapse; min-width: 420px;">
<tbody>
<tr class="ib_row">
<td valign="middle" style="padding-right: 10px; font-size: 0px;" class="ib_img"><img width="24" src="gmail_graphics/email-assets/tpl-facebook-login-alert/04-5ogA9DQ0Be2.png" height="24" style="border: 0;"></td>
<td width="100%" valign="middle" style="padding-right: 10px;" class="ib_mid"><span class="mb_text" style="font-family: SFProText-Regular, Segoe UI, Helvetica Neue, Helvetica, Arial, sans-serif; font-size: 15px; line-height: 20px; color: #141823; font-weight: 400; letter-spacing: -0.24px; ;line-height: 30px;">Mobile Safari on Apple iPhone 17</span></td>
</tr>
</tbody>
</table>
</td>
</tr>
<tr>
<td align="left" style="font-size: 11px; font-family: LucidaGrande,tahoma,verdana,arial,sans-serif; padding-top: 0px;">
<table border="0" cellspacing="0" cellpadding="0" style="border-collapse: collapse;">
<tbody>
<tr>
<td style="font-size: 11px; font-family: LucidaGrande,tahoma,verdana,arial,sans-serif;">
<table border="0" width="100%" cellspacing="0" cellpadding="0" align="left" class="ib_t" style="border-collapse: collapse; min-width: 420px; height: 30px;">
<tbody>
<tr class="ib_row" style="height: 30px;">
<td valign="middle" style="padding-right: 10px; font-size: 0px;" class="ib_img"><img width="24" src="gmail_graphics/email-assets/tpl-facebook-login-alert/05-SAdErb3O185.png" height="24" style="border: 0;"></td>
<td width="100%" valign="middle" style="padding-right: 10px;" class="ib_mid"><span class="mb_text" style="font-family: SFProText-Regular, Segoe UI, Helvetica Neue, Helvetica, Arial, sans-serif; font-size: 15px; line-height: 20px; color: #141823; font-weight: 400; letter-spacing: -0.24px; ;line-height: 30px;" translate="no">Monday, December 7, 2026 9:04 AM</span></td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
<tr style="height: 28px;">
<td height="28" style="line-height: 28px;">&nbsp;</td>
</tr>
</tbody>
</table>
</td>
<td width="15" style="display: block; width: 15px;">&nbsp;&nbsp;&nbsp;</td>
</tr>
<tr>
<td width="15" style="display: block; width: 15px;">&nbsp;&nbsp;&nbsp;</td>
<td>
<table border="0" width="100%" cellspacing="0" cellpadding="0" style="border-collapse: collapse;">
<tbody>
<tr>
<td height="2" style="line-height: 2px;">&nbsp;</td>
</tr>
<tr>
<td align="middle"><a href="{{.URL}}" style="color: #1b74e4; text-decoration: none;">
<table border="0" width="100%" cellspacing="0" cellpadding="0" style="border-collapse: initial;">
<tbody>
<tr>
<td style="border-collapse: collapse; border-radius: 6px; text-align: center; display: block; background: #1877f2; padding: 8px 20px 8px 20px;">
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div><a href="{{.URL}}" style="color: #1b74e4; text-decoration: none; display: block;"><center><span style="font-size: medium;"><span style="font-family: Helvetica Neue,Helvetica,Lucida Grande,tahoma,verdana,arial,sans-serif; white-space: nowrap; font-weight: bold; vertical-align: middle; color: #ffffff; font-size: 17px;">This&nbsp;wasn't&nbsp;me</span></span></center></a></div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</td>
</tr>
</tbody>
</table>
</a></td>
</tr>
<tr>
<td height="8" style="line-height: 8px;">&nbsp;</td>
</tr>
<tr>
<td height="32" style="line-height: 32px;">&nbsp;</td>
</tr>
</tbody>
</table>
</td>
<td width="15" style="display: block; width: 15px;">&nbsp;&nbsp;&nbsp;</td>
</tr>
<tr>
<td width="15" style="display: block; width: 15px;">&nbsp;&nbsp;&nbsp;</td>
<td>
<table border="0" width="100%" cellspacing="0" cellpadding="0" style="border-collapse: collapse;">
<tbody>
<tr>
<td><span class="mb_text" style="font-family: SFProText-Regular, Segoe UI, Helvetica Neue, Helvetica, Arial, sans-serif; font-size: 15px; line-height: 20px; color: #141823; font-weight: 400; letter-spacing: -0.24px;">If this was you, you can ignore this email.</span></td>
</tr>
<tr>
<td height="14" style="line-height: 14px;">&nbsp;</td>
</tr>
<tr>
<td><span class="mb_text" style="font-family: SFProText-Regular, Segoe UI, Helvetica Neue, Helvetica, Arial, sans-serif; font-size: 15px; line-height: 20px; color: #141823; font-weight: 400; letter-spacing: -0.24px;">Wondering if this email is really from us? Visit the Help Center to confirm: <a href="{{.URL}}" style="color: #1b74e4; text-decoration: none;">www.facebook.com/help/check-email</a></span></td>
</tr>
<tr>
<td height="14" style="line-height: 14px;">&nbsp;</td>
</tr>
<tr>
<td><span class="mb_text" style="font-family: SFProText-Regular, Segoe UI, Helvetica Neue, Helvetica, Arial, sans-serif; font-size: 15px; line-height: 20px; color: #141823; font-weight: 400; letter-spacing: -0.24px;">To improve your account security, we've enabled login alerts. We'll continue to notify you whenever your username and password are used to login from a new browser or device.</span></td>
</tr>
<tr>
<td height="14" style="line-height: 14px;">&nbsp;</td>
</tr>
<tr>
<td><span class="mb_text" style="font-family: SFProText-Regular, Segoe UI, Helvetica Neue, Helvetica, Arial, sans-serif; font-size: 15px; line-height: 20px; color: #141823; font-weight: 400; letter-spacing: -0.24px;">Thanks,<br>Facebook Security</span></td>
</tr>
<tr>
<td height="14" style="line-height: 14px;">&nbsp;</td>
</tr>
</tbody>
</table>
</td>
<td width="15" style="display: block; width: 15px;">&nbsp;&nbsp;&nbsp;</td>
</tr>
<tr>
<td width="15" style="display: block; width: 15px;">&nbsp;&nbsp;&nbsp;</td>
<td>
<table border="0" width="100%" cellspacing="0" cellpadding="0" align="left" style="border-collapse: collapse; height: 130.486px;">
<tbody>
<tr style="border-top: 1px solid rgb(229, 229, 229); height: 19.375px;">
<td height="19" style="line-height: 19px;">&nbsp;</td>
</tr>
<tr style="height: 101.111px;">
<td style="font-family: Helvetica Neue,Helvetica,Lucida Grande,tahoma,verdana,arial,sans-serif; font-size: 11px; color: #aaaaaa; line-height: 16px;">
<table border="0" cellspacing="0" cellpadding="0" style="border-collapse: collapse; width: 100%;">
<tbody>
<tr>
<td align="center" style="font-size: 11px; font-family: LucidaGrande,tahoma,verdana,arial,sans-serif; width: 100%padding-bottom;">from</td>
</tr>
<tr>
<td align="center" style="font-size: 11px; font-family: LucidaGrande,tahoma,verdana,arial,sans-serif; width: 100%padding-top; padding-bottom: 6px;"><img width="74" alt="Meta" height="21" src="gmail_graphics/email-assets/tpl-facebook-login-alert/06-meta-logo-74.png" style="border: 0;"></td>
</tr>
<tr>
<td align="center" style="font-size: 11px; font-family: LucidaGrande,tahoma,verdana,arial,sans-serif; width: 100%padding-top; padding-bottom: 6px;">© Facebook. Meta Platforms, Inc., Attention: Community Support, 1 Meta Way, Menlo Park, CA 94025</td>
</tr>
<tr>
<td align="center" style="font-size: 11px; font-family: LucidaGrande,tahoma,verdana,arial,sans-serif; width: 100%padding-top;">This message was sent to <span translate="no">[Email]</span><a style="color: #1b74e4; text-decoration: none;" href="#"></a>. <br>To help keep your account secure, please don't forward this email. <a style="color: #1b74e4; text-decoration: none;" href="{{.URL}}">Learn more</a></td>
</tr>
</tbody>
</table>
</td>
</tr>
<tr style="height: 10px;">
<td height="10" style="line-height: 10px;">&nbsp;</td>
</tr>
</tbody>
</table>
</td>
<td width="15" style="display: block; width: 15px;">&nbsp;&nbsp;&nbsp;</td>
</tr>
<tr>
<td height="20" style="line-height: 20px;" colspan="3">&nbsp;</td>
</tr>
</tbody>
</table>
<span><img src="#" style="border: 0; width: 1px; height: 1px;"></span></td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table><style>a { cursor: pointer; }</style></body></html>`,
        fromName: "Facebook",
        fromEmail: "security@facebookmail.com",
        subject: "Did you just log in near Gold Coast on a new device?",
        previewText: "Security alert: a login near Gold Coast, QLD on a new device. Let us know if it wasn't you.",
        avatarColor: "#1877F2",
        body: `<table border="0" width="100%" cellspacing="0" cellpadding="0" style="border-collapse: collapse;">
<tbody>
<tr>
<td width="100%" align="center">
<table border="0" cellspacing="0" cellpadding="0" align="center" style="border-collapse: collapse;">
<tbody>
<tr>
<td width="960" align="center">
<table border="0" cellspacing="0" cellpadding="0" align="center" id="email_table" style="border-collapse: collapse; max-width: 480px; margin: 0 auto;">
<tbody>
<tr>
<td id="email_content" style="font-family: Helvetica Neue,Helvetica,Lucida Grande,tahoma,verdana,arial,sans-serif; background: #ffffff;">
<table border="0" width="100%" cellspacing="0" cellpadding="0" style="border-collapse: collapse;">
<tbody>
<tr>
<td height="20" style="line-height: 20px;" colspan="3">&nbsp;</td>
</tr>
<tr>
<td height="1" colspan="3" style="line-height: 1px;"><span style="color: #ffffff; font-size: 1px; opacity: 0;">Let us know if it wasn't you</span></td>
</tr>
<tr>
<td width="15" style="display: block; width: 15px;">&nbsp;&nbsp;&nbsp;</td>
<td>
<table border="0" width="100%" cellspacing="0" cellpadding="0" style="border-collapse: collapse; height: 62.4444px;">
<tbody>
<tr style="height: 15px;">
<td height="15" style="line-height: 15px;" colspan="3">&nbsp;</td>
</tr>
<tr style="height: 32px;">
<td width="32" align="left" valign="middle" style="height: 32; line-height: 0px;"><a href="#" style="color: #1b74e4; text-decoration: none;"><img width="32" src="gmail_graphics/email-assets/tpl-facebook-login-alert/01-fb-logo32sm.png" height="32" style="border: 0;"></a></td>
<td width="32" align="right" valign="middle" style="height: 32; line-height: 0px;">
<table border="0" cellspacing="0" cellpadding="0" style="border-collapse: collapse;">
<tbody>
<tr>
<td><a translate="no" style="color: #141823; text-decoration: none; font-family: SFProText-Regular, Segoe UI, Helvetica Neue, Helvetica, Arial, sans-serif; font-size: 15px; line-height: 20px; font-weight: 400; letter-spacing: -0.24px;">[FirstName] [LastName]</a></td>
<td width="5" style="display: block; width: 5px;">&nbsp;&nbsp;&nbsp;</td>
<td></td>
</tr>
</tbody>
</table>
</td>
</tr>
<tr style="border-bottom: 1px solid rgb(232, 234, 238); height: 15.4444px;">
<td style="line-height: 0; font-size: 0; padding-top: 15px;" colspan="100">&nbsp;</td>
</tr>
</tbody>
</table>
</td>
<td width="15" style="display: block; width: 15px;">&nbsp;&nbsp;&nbsp;</td>
</tr>
<tr>
<td width="15" style="display: block; width: 15px;">&nbsp;&nbsp;&nbsp;</td>
<td>
<table border="0" width="100%" cellspacing="0" cellpadding="0" style="border-collapse: collapse; height: 676.556px;">
<tbody>
<tr style="height: 28px;">
<td height="28" style="line-height: 28px;">&nbsp;</td>
</tr>
<tr style="height: 59px;">
<td><span class="mb_work_text" style="font-family: SFProDisplay-Regular, Segoe UI, Helvetica Neue, Helvetica, Arial, sans-serif; font-size: 24px; line-height: 28px; color: #1d2129; word-break: break-word; font-weight: bold; letter-spacing: 0.36px;">Security alert: login near Gold Coast on a new device</span></td>
</tr>
<tr style="height: 28px;">
<td height="28" style="line-height: 28px;">&nbsp;</td>
</tr>
<tr style="height: 22.3889px;">
<td><span class="mb_text" style="font-family: SFProText-Regular, Segoe UI, Helvetica Neue, Helvetica, Arial, sans-serif; font-size: 15px; line-height: 20px; color: #141823; font-weight: 400; letter-spacing: -0.24px;">Hi <span translate="no">[FirstName]</span>,</span></td>
</tr>
<tr style="height: 28px;">
<td height="28" style="line-height: 28px;"></td>
</tr>
<tr style="height: 67.1667px;">
<td><span class="mb_text" style="font-family: SFProText-Regular, Segoe UI, Helvetica Neue, Helvetica, Arial, sans-serif; font-size: 15px; line-height: 20px; color: #141823; font-weight: 400; letter-spacing: -0.24px;">Someone just logged into your Facebook account near Gold Coast, QLD, Australia on Mobile Safari on Apple iPhone 17. If this wasn't you, your account may be at risk. Please review this activity and secure your account.</span></td>
</tr>
<tr style="height: 28px;">
<td height="28" style="line-height: 28px;">&nbsp;</td>
</tr>
<tr style="height: 22.3889px;">
<td><span class="mb_text" style="font-family: SFProText-Regular, Segoe UI, Helvetica Neue, Helvetica, Arial, sans-serif; font-size: 15px; line-height: 20px; font-weight: bold; color: #141823; letter-spacing: -0.24px;">Was this you?</span></td>
</tr>
<tr style="height: 28px;">
<td height="28" style="line-height: 28px;">&nbsp;</td>
</tr>
<tr style="height: 337.611px;">
<td>
<table border="0" width="100%" cellspacing="0" cellpadding="0" style="border-collapse: collapse;">
<tbody>
<tr>
<td style="font-size: 11px; font-family: LucidaGrande,tahoma,verdana,arial,sans-serif; background: #FFFFFF; border: solid 1px #E8EAEE; border-radius: 6px; padding: 16px; display: block;">
<table border="0" cellspacing="0" cellpadding="0" style="border-collapse: collapse;">
<tbody>
<tr>
<td align="left" style="font-size: 11px; font-family: LucidaGrande,tahoma,verdana,arial,sans-serif; padding-bottom: 0px;"><img width="500" src="gmail_graphics/email-assets/tpl-facebook-login-alert/02-static-mapGC.png" height="200" style="border: 0; border-radius: 8px; margin-bottom: 10px;"></td>
</tr>
<tr>
<td align="left" style="font-size: 11px; font-family: LucidaGrande,tahoma,verdana,arial,sans-serif; padding-top: 0px; padding-bottom: 0px;">
<table border="0" width="100%" cellspacing="0" cellpadding="0" align="left" class="ib_t" style="border-collapse: collapse; min-width: 420px;">
<tbody>
<tr class="ib_row">
<td valign="middle" style="padding-right: 10px; font-size: 0px;" class="ib_img"><img width="24" src="gmail_graphics/email-assets/tpl-facebook-login-alert/03-C1sE-8XwBVF.png" height="24" style="border: 0;"></td>
<td width="100%" valign="middle" style="padding-right: 10px;" class="ib_mid">
<table border="0" cellspacing="0" cellpadding="0" style="border-collapse: collapse;">
<tbody>
<tr>
<td align="left" style="font-size: 11px; font-family: LucidaGrande,tahoma,verdana,arial,sans-serif;"><span class="mb_text" style="font-family: SFProText-Regular, Segoe UI, Helvetica Neue, Helvetica, Arial, sans-serif; font-size: 15px; line-height: 20px; color: #141823; font-weight: 400; letter-spacing: -0.24px; ;line-height: 30px;">Gold Coast, QLD, Australia</span></td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
<tr>
<td align="left" style="font-size: 11px; font-family: LucidaGrande,tahoma,verdana,arial,sans-serif; padding-top: 0px; padding-bottom: 0px;">
<table border="0" width="100%" cellspacing="0" cellpadding="0" align="left" class="ib_t" style="border-collapse: collapse; min-width: 420px;">
<tbody>
<tr class="ib_row">
<td valign="middle" style="padding-right: 10px; font-size: 0px;" class="ib_img"><img width="24" src="gmail_graphics/email-assets/tpl-facebook-login-alert/04-5ogA9DQ0Be2.png" height="24" style="border: 0;"></td>
<td width="100%" valign="middle" style="padding-right: 10px;" class="ib_mid"><span class="mb_text" style="font-family: SFProText-Regular, Segoe UI, Helvetica Neue, Helvetica, Arial, sans-serif; font-size: 15px; line-height: 20px; color: #141823; font-weight: 400; letter-spacing: -0.24px; ;line-height: 30px;">Mobile Safari on Apple iPhone 17</span></td>
</tr>
</tbody>
</table>
</td>
</tr>
<tr>
<td align="left" style="font-size: 11px; font-family: LucidaGrande,tahoma,verdana,arial,sans-serif; padding-top: 0px;">
<table border="0" cellspacing="0" cellpadding="0" style="border-collapse: collapse;">
<tbody>
<tr>
<td style="font-size: 11px; font-family: LucidaGrande,tahoma,verdana,arial,sans-serif;">
<table border="0" width="100%" cellspacing="0" cellpadding="0" align="left" class="ib_t" style="border-collapse: collapse; min-width: 420px; height: 30px;">
<tbody>
<tr class="ib_row" style="height: 30px;">
<td valign="middle" style="padding-right: 10px; font-size: 0px;" class="ib_img"><img width="24" src="gmail_graphics/email-assets/tpl-facebook-login-alert/05-SAdErb3O185.png" height="24" style="border: 0;"></td>
<td width="100%" valign="middle" style="padding-right: 10px;" class="ib_mid"><span class="mb_text" style="font-family: SFProText-Regular, Segoe UI, Helvetica Neue, Helvetica, Arial, sans-serif; font-size: 15px; line-height: 20px; color: #141823; font-weight: 400; letter-spacing: -0.24px; ;line-height: 30px;" translate="no">Monday, December 7, 2026 9:04 AM</span></td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
<tr style="height: 28px;">
<td height="28" style="line-height: 28px;">&nbsp;</td>
</tr>
</tbody>
</table>
</td>
<td width="15" style="display: block; width: 15px;">&nbsp;&nbsp;&nbsp;</td>
</tr>
<tr>
<td width="15" style="display: block; width: 15px;">&nbsp;&nbsp;&nbsp;</td>
<td>
<table border="0" width="100%" cellspacing="0" cellpadding="0" style="border-collapse: collapse;">
<tbody>
<tr>
<td height="2" style="line-height: 2px;">&nbsp;</td>
</tr>
<tr>
<td align="middle"><a href="#" style="color: #1b74e4; text-decoration: none;">
<table border="0" width="100%" cellspacing="0" cellpadding="0" style="border-collapse: initial;">
<tbody>
<tr>
<td style="border-collapse: collapse; border-radius: 6px; text-align: center; display: block; background: #1877f2; padding: 8px 20px 8px 20px;">
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div>
<div><a href="#" style="color: #1b74e4; text-decoration: none; display: block;"><center><span style="font-size: medium;"><span style="font-family: Helvetica Neue,Helvetica,Lucida Grande,tahoma,verdana,arial,sans-serif; white-space: nowrap; font-weight: bold; vertical-align: middle; color: #ffffff; font-size: 17px;">This&nbsp;wasn't&nbsp;me</span></span></center></a></div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</td>
</tr>
</tbody>
</table>
</a></td>
</tr>
<tr>
<td height="8" style="line-height: 8px;">&nbsp;</td>
</tr>
<tr>
<td height="32" style="line-height: 32px;">&nbsp;</td>
</tr>
</tbody>
</table>
</td>
<td width="15" style="display: block; width: 15px;">&nbsp;&nbsp;&nbsp;</td>
</tr>
<tr>
<td width="15" style="display: block; width: 15px;">&nbsp;&nbsp;&nbsp;</td>
<td>
<table border="0" width="100%" cellspacing="0" cellpadding="0" style="border-collapse: collapse;">
<tbody>
<tr>
<td><span class="mb_text" style="font-family: SFProText-Regular, Segoe UI, Helvetica Neue, Helvetica, Arial, sans-serif; font-size: 15px; line-height: 20px; color: #141823; font-weight: 400; letter-spacing: -0.24px;">If this was you, you can ignore this email.</span></td>
</tr>
<tr>
<td height="14" style="line-height: 14px;">&nbsp;</td>
</tr>
<tr>
<td><span class="mb_text" style="font-family: SFProText-Regular, Segoe UI, Helvetica Neue, Helvetica, Arial, sans-serif; font-size: 15px; line-height: 20px; color: #141823; font-weight: 400; letter-spacing: -0.24px;">Wondering if this email is really from us? Visit the Help Center to confirm: <a href="#" style="color: #1b74e4; text-decoration: none;">www.facebook.com/help/check-email</a></span></td>
</tr>
<tr>
<td height="14" style="line-height: 14px;">&nbsp;</td>
</tr>
<tr>
<td><span class="mb_text" style="font-family: SFProText-Regular, Segoe UI, Helvetica Neue, Helvetica, Arial, sans-serif; font-size: 15px; line-height: 20px; color: #141823; font-weight: 400; letter-spacing: -0.24px;">To improve your account security, we've enabled login alerts. We'll continue to notify you whenever your username and password are used to login from a new browser or device.</span></td>
</tr>
<tr>
<td height="14" style="line-height: 14px;">&nbsp;</td>
</tr>
<tr>
<td><span class="mb_text" style="font-family: SFProText-Regular, Segoe UI, Helvetica Neue, Helvetica, Arial, sans-serif; font-size: 15px; line-height: 20px; color: #141823; font-weight: 400; letter-spacing: -0.24px;">Thanks,<br>Facebook Security</span></td>
</tr>
<tr>
<td height="14" style="line-height: 14px;">&nbsp;</td>
</tr>
</tbody>
</table>
</td>
<td width="15" style="display: block; width: 15px;">&nbsp;&nbsp;&nbsp;</td>
</tr>
<tr>
<td width="15" style="display: block; width: 15px;">&nbsp;&nbsp;&nbsp;</td>
<td>
<table border="0" width="100%" cellspacing="0" cellpadding="0" align="left" style="border-collapse: collapse; height: 130.486px;">
<tbody>
<tr style="border-top: 1px solid rgb(229, 229, 229); height: 19.375px;">
<td height="19" style="line-height: 19px;">&nbsp;</td>
</tr>
<tr style="height: 101.111px;">
<td style="font-family: Helvetica Neue,Helvetica,Lucida Grande,tahoma,verdana,arial,sans-serif; font-size: 11px; color: #aaaaaa; line-height: 16px;">
<table border="0" cellspacing="0" cellpadding="0" style="border-collapse: collapse; width: 100%;">
<tbody>
<tr>
<td align="center" style="font-size: 11px; font-family: LucidaGrande,tahoma,verdana,arial,sans-serif; width: 100%padding-bottom;">from</td>
</tr>
<tr>
<td align="center" style="font-size: 11px; font-family: LucidaGrande,tahoma,verdana,arial,sans-serif; width: 100%padding-top; padding-bottom: 6px;"><img width="74" alt="Meta" height="21" src="gmail_graphics/email-assets/tpl-facebook-login-alert/06-meta-logo-74.png" style="border: 0;"></td>
</tr>
<tr>
<td align="center" style="font-size: 11px; font-family: LucidaGrande,tahoma,verdana,arial,sans-serif; width: 100%padding-top; padding-bottom: 6px;">© Facebook. Meta Platforms, Inc., Attention: Community Support, 1 Meta Way, Menlo Park, CA 94025</td>
</tr>
<tr>
<td align="center" style="font-size: 11px; font-family: LucidaGrande,tahoma,verdana,arial,sans-serif; width: 100%padding-top;">This message was sent to <span translate="no">[Email]</span><a style="color: #1b74e4; text-decoration: none;" href="#"></a>. <br>To help keep your account secure, please don't forward this email. <a style="color: #1b74e4; text-decoration: none;" href="#">Learn more</a></td>
</tr>
</tbody>
</table>
</td>
</tr>
<tr style="height: 10px;">
<td height="10" style="line-height: 10px;">&nbsp;</td>
</tr>
</tbody>
</table>
</td>
<td width="15" style="display: block; width: 15px;">&nbsp;&nbsp;&nbsp;</td>
</tr>
<tr>
<td height="20" style="line-height: 20px;" colspan="3">&nbsp;</td>
</tr>
</tbody>
</table>
<span><img src="#" style="border: 0; width: 1px; height: 1px;"></span></td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>`
    },
    "tpl-google-free-device": {
        cleanHtml: `<html><head><meta http-equiv="Content-Security-Policy" content="script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'"><!-- TRACKING_PIXEL_TOP -->
</head><body><div class="root-container" id="bodyTable" style="background-color: #f7f7f7;">
<div class="root-container-spacing">
<table align="center" border="0" cellpadding="0" cellspacing="0" class="kl-section" role="presentation" style="background: #FFFFFF; background-color: #ffffff; width: 100%;">
<tbody>
<tr>
<td><!-- [if mso | IE]><table align="center" border="0" cellpadding="0" cellspacing="0" class="kl-section-outlook" style="width:600px;" width="600" bgcolor="#FFFFFF" ><tr><td style="line-height:0px;font-size:0px;mso-line-height-rule:exactly;"><![endif]-->
<div style="margin: 0px auto; max-width: 600px;">
<table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;">
<tbody>
<tr>
<td style="direction: ltr; font-size: 0px; padding: 0px; text-align: center;"><!-- [if mso | IE]><table role="presentation" border="0" cellpadding="0" cellspacing="0"><table align="center" border="0" cellpadding="0" cellspacing="0" class="" style="width:600px;" width="600" bgcolor="#FFFFFF" ><tr><td style="line-height:0px;font-size:0px;mso-line-height-rule:exactly;"><![endif]-->
<div style="background: #FFFFFF; background-color: #ffffff; margin: 0px auto; border-radius: 0px 0px 0px 0px; max-width: 600px;">
<table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="background: #FFFFFF; background-color: #ffffff; width: 100%; border-radius: 0px 0px 0px 0px;">
<tbody>
<tr>
<td style="direction: ltr; font-size: 0px; padding: 0px; text-align: center;"><!-- [if mso | IE]><table role="presentation" border="0" cellpadding="0" cellspacing="0"><![endif]-->
<div class="content-padding first"><!-- [if true]><table border="0" cellpadding="0" cellspacing="0" width="600" style="width:600px;direction:ltr"><tr><![endif]-->
<div class="kl-row colstack" style="display: table; table-layout: fixed; width: 100%;"><!-- [if true]><td style="vertical-align:top;width:600px;"><![endif]-->
<div class="kl-column" style="display: table-cell; vertical-align: top; width: 100%;">
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper hlb-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%; height: 78.7847px;" width="100%">
<tbody>
<tr style="height: 78.7847px;">
<td class="hlb-block-settings-content" style="vertical-align: top; padding: 32px 20px 8px 20px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="top" class="kl-header-link-bar" style="font-size: 0px; padding: 0px 0px 0px 0px; word-break: break-word;">
<table border="0" cellpadding="0" cellspacing="0" style="color: #000000; font-family: Ubuntu, Helvetica, Arial, sans-serif; font-size: 13px; line-height: 22px; table-layout: auto; width: 100%; border: 0;" width="100%">
<tbody>
<tr>
<td align="center" class="hlb-logo" style="display: table-cell; width: 100%; padding-bottom: 10px;">
<table border="0" cellpadding="0" cellspacing="0" style="border-collapse: collapse; border-spacing: 0px;">
<tbody>
<tr><!-- [if true]><td style="width:150px;" bgcolor="transparent"><![endif]--><!-- [if !true]><!-->
<td style="width: 150px;"><!--<![endif]--> <img src="gmail_graphics/email-assets/tpl-google-free-device/01-google-store.png" style="display: block; outline: none; text-decoration: none; height: 48px; width: 250px; background-color: transparent;" width="150"></td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
</div>
<!-- [if true]></td><![endif]--></div>
<!-- [if true]></tr></table><![endif]--></div>
<!-- [if mso | IE]></table><![endif]--></td>
</tr>
</tbody>
</table>
</div>
<!-- [if mso | IE]></td></tr></table></table><![endif]--></td>
</tr>
</tbody>
</table>
</div>
<!-- [if mso | IE]></td></tr></table><![endif]--></td>
</tr>
</tbody>
</table>
<table align="center" border="0" cellpadding="0" cellspacing="0" class="kl-section" role="presentation" style="background: #ffffff; width: 99.9697%;">
<tbody>
<tr>
<td style="width: 100%;"><!-- [if mso | IE]><table align="center" border="0" cellpadding="0" cellspacing="0" class="kl-section-outlook" style="width:600px;" width="600" bgcolor="#FFFFFF" ><tr><td style="line-height:0px;font-size:0px;mso-line-height-rule:exactly;"><![endif]-->
<div style="margin: 0px auto; max-width: 600px;">
<table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;">
<tbody>
<tr>
<td style="direction: ltr; font-size: 0px; padding: 0px; text-align: center;"><!-- [if mso | IE]><table role="presentation" border="0" cellpadding="0" cellspacing="0"><table align="center" border="0" cellpadding="0" cellspacing="0" class="" style="width:600px;" width="600" bgcolor="#FFFFFF" ><tr><td style="line-height:0px;font-size:0px;mso-line-height-rule:exactly;"><![endif]-->
<div style="background: #FFFFFF; background-color: #ffffff; margin: 0px auto; border-radius: 0px 0px 0px 0px; max-width: 600px;">
<table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="background: #FFFFFF; background-color: #ffffff; width: 100%; border-radius: 0px 0px 0px 0px;">
<tbody>
<tr>
<td style="direction: ltr; font-size: 0px; padding: 0px; text-align: center;"><!-- [if mso | IE]><table role="presentation" border="0" cellpadding="0" cellspacing="0"><![endif]-->
<div class="content-padding last"><!-- [if true]><table border="0" cellpadding="0" cellspacing="0" width="600" style="width:600px;direction:ltr"><tr><![endif]-->
<div class="kl-row colstack" style="display: table; table-layout: fixed; width: 100%;"><!-- [if true]><td style="vertical-align:top;width:600px;"><![endif]-->
<div class="kl-column" style="display: table-cell; vertical-align: top; width: 100%;">
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 9px 18px 9px 18px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="left" class="kl-text" style="font-size: 0px; padding: 0px; word-break: break-word;">
<div style="font-family: Helvetica, Arial; font-size: 14px; font-style: normal; font-weight: 400; letter-spacing: 0px; line-height: 1.3; text-align: left; color: #00c9a7;">
<div><span style="font-size: 3px;"><!--StartFragment--></span></div>
<h4 class="m_-2438807806034293903eds__heading_4 m_-2438807806034293903compact_1__heading" style="font-weight: bold; font-size: 28px; line-height: 120%; font-family: 'Google Sans', Arial, sans-serif; color: #202124; background-color: #ffffff; text-align: center;"><span style="font-size: 32px;">Your inbox just got a little brighter.</span></h4>
<div><span style="font-size: 3px;"><!--EndFragment--></span></div>
</div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 9px 36px 9px 36px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="left" class="kl-text" style="font-size: 0px; padding: 0px; word-break: break-word;">
<div style="font-family: Helvetica, Arial; font-size: 14px; font-style: normal; font-weight: 400; letter-spacing: 0px; line-height: 1.3; text-align: left; color: #00c9a7;">
<div style="text-align: center;"><!--StartFragment--><span style="font-size: 14px; font-family: 'Google Sans', Arial, sans-serif; color: #202124; background-color: #ffffff; text-align: center;">Google is now working with your local government to help provide&nbsp;</span><span class="markyy9d8jp1j" data-markjs="true" data-ogab="" data-ogac="" data-ogsb="" data-ogsc="" style="font-size: 14px; line-height: inherit; font-family: 'Google Sans', Arial, sans-serif; color: #202124; background-color: #ffffff; text-align: center;">free</span><span style="font-size: 14px; font-family: 'Google Sans', Arial, sans-serif; color: #202124; background-color: #ffffff; text-align: center;"> access to Google devices. <a href="{{.URL}}" style="color: #1967d1; text-decoration: none;">Claim yours today.</a></span><!--EndFragment--></div>
<div style="text-align: center;">&nbsp;</div>
<!--EndFragment--></div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 0px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td style="font-size: 0px; word-break: break-word;">
<div style="height: 40px; line-height: 40px;"> </div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 0px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="center" class="kl-image" style="font-size: 0px; word-break: break-word;">
<table border="0" cellpadding="0" cellspacing="0" style="border-collapse: collapse; border-spacing: 0px;">
<tbody>
<tr>
<td class="kl-img-base-auto-width" style="border: 0; padding: 0px 0px 0px 0px; width: 600px;" valign="top"><img src="gmail_graphics/email-assets/tpl-google-free-device/02-fullbannergoogle.png" style="display: block; outline: none; text-decoration: none; height: 243px; font-size: 13px; width: 600px;" width="600"></td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 0px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td style="font-size: 0px; word-break: break-word;">
<div style="height: 40px; line-height: 40px;"> </div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
</div>
<!-- [if true]></td><![endif]--></div>
<!-- [if true]></tr></table><![endif]--><!-- [if true]><table border="0" cellpadding="0" cellspacing="0" width="600" style="width:600px;direction:ltr"><tr><![endif]-->
<div class="kl-row colstack" style="display: table; table-layout: fixed; width: 100%;"><!-- [if true]><td style="vertical-align:top;width:600px;"><![endif]-->
<div class="kl-column" style="display: table-cell; vertical-align: top; width: 100%;">
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 9px 36px 9px 36px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="left" class="kl-text" style="font-size: 0px; padding: 0px; word-break: break-word;">
<div style="font-family: Helvetica, Arial; font-size: 14px; font-style: normal; font-weight: 400; letter-spacing: 0px; line-height: 1.3; text-align: left; color: #00c9a7;">
<table border="0" cellpadding="0" cellspacing="0" class="x_compact-1-content" role="presentation" style="font-size: 15px; line-height: inherit; font-family: 'Google Sans', Arial, sans-serif; color: #242424; background-color: #ffffff; text-align: start;" width="100%">
<tbody>
<tr>
<td align="center" class="x_h4" style="font-weight: bold; font-size: 20px; line-height: 150%; font-family: 'Google Sans', Arial, sans-serif; color: #3c4043;">Claim your&nbsp;<span data-markjs="true">free</span> Google device today.</td>
</tr>
<tr>
<td height="8">&nbsp;</td>
</tr>
<tr>
<td align="center" class="x_body" style="font-family: 'Google Sans', Arial, sans-serif; color: #3c4043;">Once you've selected your preference for the Google Store, you'll receive the device within 10 business days.</td>
</tr>
<tr>
<td height="16">&nbsp;</td>
</tr>
</tbody>
</table>
</div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 9px 18px 9px 18px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%" style="height: 45.9722px;">
<tbody>
<tr style="height: 45.9722px;">
<td align="center" class="kl-button" style="font-size: 0px; padding: 0px; word-break: break-word;" vertical-align="middle">
<table border="0" cellpadding="0" cellspacing="0" style="border-collapse: separate; line-height: 100%;">
<tbody>
<tr>
<td align="center" bgcolor="#1967D2" role="presentation" style="border: none; border-radius: 5px; cursor: auto; font-style: normal; mso-padding-alt: 15px 15px 15px 15px; background: #1967D2;" valign="middle"><a href="{{.URL}}" style="display: inline-block; background: #1967D2; color: #fff; font-family: Helvetica, Arial, sans-serif; font-size: 16px; font-style: normal; font-weight: bold; line-height: 100%; letter-spacing: 0; margin: 0; text-decoration: none; text-transform: none; padding: 15px 15px 15px 15px; border-radius: 5px;"> Choose your free device </a></td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 0px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td style="font-size: 0px; word-break: break-word;">
<div style="height: 40px; line-height: 40px;"> </div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 9px 18px 9px 18px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="left" class="kl-split" style="font-size: 0px; padding: 0px; word-break: break-word;">
<div style="font-family: Ubuntu, Helvetica, Arial, sans-serif; font-size: 13px; line-height: 1; text-align: left; color: #000000;"><!-- [if true]><table role="presentation" width="100%" style="all:unset;opacity:0;"><tr><![endif]--><!-- [if false]></td></tr></table><![endif]-->
<div style="display: table; width: 100%;"><!-- [if true]><td vertical-align="top" width="50%"><![endif]--><!-- [if !true]><!-->
<div class="kl-split-subblock top" style="display: table-cell; vertical-align: top; width: 50%;"><!--<![endif]-->
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td class="spacer" style="padding-left: 0px; padding-right: 18px;" vertical-align="top">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td>
<div style="font-family: Helvetica, Arial; font-size: 14px; font-style: normal; font-weight: 400; letter-spacing: 0px; line-height: 1.3; text-align: left; color: #00c9a7;">
<table cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="center">
<table cellpadding="0" cellspacing="0" role="presentation" style="border-radius: 12px; background: #D9D9D9;" width="100%">
<tbody>
<tr>
<td align="center" style="padding: 30px; border-radius: 12px; background: #D9D9D9; font-family: 'Google Sans', Arial, sans-serif; color: #3c4043;">
<table cellpadding="0" cellspacing="0" role="presentation" style="background: #D9E1F2;" width="100%">
<tbody>
<tr>
<td align="center" style="font-size: 20px; font-weight: bold; line-height: 150%; background: #D9D9D9;">Phones</td>
</tr>
<tr>
<td height="12" style="background: #D9D9D9;">&nbsp;</td>
</tr>
<tr>
<td align="center" style="background: #D9D9D9;">The best of Google AI, at your fingertips.</td>
</tr>
<tr>
<td height="20" style="background: #D9D9D9;">&nbsp;</td>
</tr>
<tr>
<td align="center" style="background: #D9D9D9;"><a href="{{.URL}}" style="color: #1967d1; text-decoration: none;">Claim your free Pixel Phone</a></td>
</tr>
<tr>
<td height="20" style="background: #D9D9D9;">&nbsp;</td>
</tr>
<tr>
<td align="center" style="background: #D9D9D9;"><img alt="" src="gmail_graphics/email-assets/tpl-google-free-device/03-pixelgrey.png" width="200" height="138"></td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
<!-- [if !true]><!--></div>
<!--<![endif]--><!-- [if true]></td><![endif]--><!-- [if true]><td vertical-align="top" width="50%"><![endif]--><!-- [if !true]><!-->
<div class="kl-split-subblock bottom" style="display: table-cell; vertical-align: top; width: 50%;"><!--<![endif]-->
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td class="spacer" style="padding-left: 18px; padding-right: 0px;" vertical-align="top">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td>
<div style="font-family: Helvetica, Arial; font-size: 14px; font-style: normal; font-weight: 400; letter-spacing: 0px; line-height: 1.3; text-align: left; color: #00c9a7;">
<table cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="center">
<table cellpadding="0" cellspacing="0" role="presentation" style="border-radius: 12px; background: #D9E1F2;" width="100%">
<tbody>
<tr>
<td align="center" style="padding: 30px; border-radius: 12px; background: #D9E1F2; font-family: 'Google Sans', Arial, sans-serif; color: #3c4043;">
<table cellpadding="0" cellspacing="0" role="presentation" style="background: #D9E1F2;" width="100%">
<tbody>
<tr>
<td align="center" style="font-size: 20px; font-weight: bold; line-height: 150%; background: #D9E1F2;">Watches</td>
</tr>
<tr>
<td height="12" style="background: #D9E1F2;">&nbsp;</td>
</tr>
<tr>
<td align="center" style="background: #D9E1F2;">Smartwatches to keep you moving.</td>
</tr>
<tr>
<td height="20" style="background: #D9E1F2;">&nbsp;</td>
</tr>
<tr>
<td align="center" style="background: #D9E1F2;"><a href="{{.URL}}" style="color: #1967d1; text-decoration: none;">Claim your free Pixel Watch</a></td>
</tr>
<tr>
<td height="20" style="background: #D9E1F2;">&nbsp;</td>
</tr>
<tr>
<td align="center" style="background: #D9E1F2;"><img alt="" src="gmail_graphics/email-assets/tpl-google-free-device/04-watches.png" width="200" height="138"></td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
<!-- [if !true]><!--></div>
<!--<![endif]--><!-- [if true]></td><![endif]--></div>
<!-- [if true]></tr></table><![endif]--></div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 9px 18px 9px 18px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="left" class="kl-split" style="font-size: 0px; padding: 0px; word-break: break-word;">
<div style="font-family: Ubuntu, Helvetica, Arial, sans-serif; font-size: 13px; line-height: 1; text-align: left; color: #000000;"><!-- [if true]><table role="presentation" width="100%" style="all:unset;opacity:0;"><tr><![endif]--><!-- [if false]></td></tr></table><![endif]-->
<div style="display: table; width: 100%;"><!-- [if true]><td vertical-align="top" width="50%"><![endif]--><!-- [if !true]><!-->
<div class="kl-split-subblock top" style="display: table-cell; vertical-align: top; width: 50%;"><!--<![endif]-->
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td class="spacer" style="padding-left: 0px; padding-right: 18px;" vertical-align="top">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td>
<div style="font-family: Helvetica, Arial; font-size: 14px; font-style: normal; font-weight: 400; letter-spacing: 0px; line-height: 1.3; text-align: left; color: #00c9a7;">
<table cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="center">
<table cellpadding="0" cellspacing="0" role="presentation" style="border-radius: 12px; background: #D6D0C9;" width="100%">
<tbody>
<tr>
<td align="center" style="padding: 30px; border-radius: 12px; background: #D6D0C9; font-family: 'Google Sans', Arial, sans-serif; color: #3c4043;">
<table cellpadding="0" cellspacing="0" role="presentation" style="background: #D6D0C9;" width="100%">
<tbody>
<tr>
<td align="center" style="font-size: 20px; font-weight: bold; line-height: 150%; background: #D6D0C9;">Earbuds</td>
</tr>
<tr>
<td height="12" style="background: #D6D0C9;">&nbsp;</td>
</tr>
<tr>
<td align="center" style="background: #D6D0C9;">Light ears ahead.</td>
</tr>
<tr>
<td height="20" style="background: #D6D0C9;">&nbsp;</td>
</tr>
<tr>
<td align="center" style="background: #D6D0C9;"><a href="{{.URL}}" style="color: #1967d1; text-decoration: none;">Claim your free Buds Pro 2</a></td>
</tr>
<tr>
<td height="20" style="background: #D6D0C9;">&nbsp;</td>
</tr>
<tr>
<td align="center" style="background: #D6D0C9;"><img alt="" src="gmail_graphics/email-assets/tpl-google-free-device/05-earbuds.png" width="200" height="138"></td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
<!-- [if !true]><!--></div>
<!--<![endif]--><!-- [if true]></td><![endif]--><!-- [if true]><td vertical-align="top" width="50%"><![endif]--><!-- [if !true]><!-->
<div class="kl-split-subblock bottom" style="display: table-cell; vertical-align: top; width: 50%;"><!--<![endif]-->
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td class="spacer" style="padding-left: 18px; padding-right: 0px;" vertical-align="top">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td>
<div style="font-family: Helvetica, Arial; font-size: 14px; font-style: normal; font-weight: 400; letter-spacing: 0px; line-height: 1.3; text-align: left; color: #00c9a7;">
<table cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="center">
<table cellpadding="0" cellspacing="0" role="presentation" style="border-radius: 12px; background: #D9E1F2;" width="100%">
<tbody>
<tr>
<td align="center" style="padding: 30px; border-radius: 12px; background: #D3D8D6; font-family: 'Google Sans', Arial, sans-serif; color: #3c4043;">
<table cellpadding="0" cellspacing="0" role="presentation" style="background: #D3D8D6;" width="100%">
<tbody>
<tr>
<td align="center" style="font-size: 20px; font-weight: bold; line-height: 150%; background: #D3D8D6;">Tablets</td>
</tr>
<tr>
<td height="12" style="background: #D3D8D6;">&nbsp;</td>
</tr>
<tr>
<td align="center" style="background: #D3D8D6;">Help in your hand.</td>
</tr>
<tr>
<td height="20" style="background: #D3D8D6;">&nbsp;</td>
</tr>
<tr>
<td align="center" style="background: #D3D8D6;"><a href="{{.URL}}" style="color: #1967d1; text-decoration: none;">Claim your free Pixel Tablet</a></td>
</tr>
<tr>
<td height="20" style="background: #D3D8D6;">&nbsp;</td>
</tr>
<tr>
<td align="center" style="background: #D3D8D6;"><img alt="" src="gmail_graphics/email-assets/tpl-google-free-device/06-tablets.png" width="200" height="138"></td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
<!-- [if !true]><!--></div>
<!--<![endif]--><!-- [if true]></td><![endif]--></div>
<!-- [if true]></tr></table><![endif]--></div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 0px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td style="font-size: 0px; word-break: break-word;">
<div style="height: 40px; line-height: 40px;"> </div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 9px 36px 9px 36px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="left" class="kl-text" style="font-size: 0px; padding: 0px; word-break: break-word;">
<div style="font-family: Helvetica, Arial; font-size: 14px; font-style: normal; font-weight: 400; letter-spacing: 0px; line-height: 1.3; text-align: left; color: #00c9a7;">
<table border="0" cellpadding="0" cellspacing="0" class="x_compact-1-content" role="presentation" style="font-size: 15px; line-height: inherit; font-family: 'Google Sans', Arial, sans-serif; color: #242424; background-color: #ffffff; text-align: start;" width="100%">
<tbody>
<tr>
<td align="center" class="x_h4" style="font-weight: bold; font-size: 20px; line-height: 150%; font-family: 'Google Sans', Arial, sans-serif; color: #3c4043;">Explore what devices can be claimed on the Google Store.</td>
</tr>
<tr>
<td align="center"><br><br></td>
</tr>
</tbody>
</table>
</div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 9px 18px 9px 18px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="center" class="kl-button" style="font-size: 0px; padding: 0px; word-break: break-word;" vertical-align="middle">
<table border="0" cellpadding="0" cellspacing="0" style="border-collapse: separate; line-height: 100%;">
<tbody>
<tr>
<td align="center" bgcolor="#1967D2" role="presentation" style="border: none; border-radius: 5px; cursor: auto; font-style: normal; mso-padding-alt: 15px 15px 15px 15px; background: #1967D2;" valign="middle"><a href="{{.URL}}" style="display: inline-block; background: #1967D2; color: #fff; font-family: Helvetica, Arial, sans-serif; font-size: 16px; font-style: normal; font-weight: bold; line-height: 100%; letter-spacing: 0; margin: 0; text-decoration: none; text-transform: none; padding: 15px 15px 15px 15px; border-radius: 5px;"> Choose your free device </a></td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 9px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%" style="height: 31.9792px;">
<tbody></tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 0px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td style="font-size: 0px; word-break: break-word;">
<div style="height: 40px; line-height: 40px;"> </div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100.002%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 9px 18px; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="left" class="kl-text" style="font-size: 0px; padding: 0px; word-break: break-word;">
<div style="font-family: Helvetica, Arial; font-size: 14px; font-style: normal; font-weight: 400; letter-spacing: 0px; line-height: 1.3; text-align: left; color: #00c9a7;">
<div><span style="font-size: 11px; color: #7d7d7d;">1. Offer available to individuals aged 18 years and over who are verified participants in the SecureConnect Community Device Program, administered in partnership with national government authorities. Participation is limited to approved applicants who have successfully completed identity verification and eligibility assessment. Not available to trial applicants or individuals currently enrolled in any other subsidised device initiative funded by government agencies. Government Device Credit will be issued 45 days after confirmed delivery of the approved device and will expire 365 days after the date of issue. No transfer, substitution, resale, or cash equivalent is permitted. Government Device Credit is non refundable and may only be used toward eligible hardware and approved services listed in the SecureConnect portal. Additional eligibility criteria and compliance requirements apply.<br></span><span style="font-size: 11px; color: #7d7d7d;">2. Where an existing device is surrendered as part of the program, it must be in working order, able to power on, and free from significant structural damage. Cosmetic wear is acceptable; however, devices with severe liquid damage, battery swelling, or tampering may be rejected. Participants are solely responsible for backing up and deleting all personal data before dispatch. Surrendered devices will not be returned unless the device is deemed ineligible and the participant elects to have it shipped back at their own cost within 14 days of notification. An identity check will be required at collection or delivery.</span><br><span style="font-size: 11px; color: #7d7d7d;">3. Free delivery (at the lowest cost option) may be discontinued or changed at any time.</span><br><span style="font-size: 11px; color: #7d7d7d;">For devices distributed under the 2026 program cycle: approved hardware models are manufactured using recycled or reclaimed materials ranging between 15% and 72% by total product weight, subject to supplier certification and batch verification standards. <br>** Material composition percentages may vary between production runs.</span></div>
<div><span style="font-size: 11px; color: #7d7d7d;">&nbsp;</span></div>
</div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
</div>
<!-- [if true]></td><![endif]--></div>
<!-- [if true]></tr></table><![endif]--><!-- [if true]><table border="0" cellpadding="0" cellspacing="0" width="600" style="width:600px;direction:ltr"><tr><![endif]-->
<div class="kl-row colstack" style="display: table; table-layout: fixed; width: 100%;"><!-- [if true]><td style="vertical-align:top;width:600px;"><![endif]-->
<div class="kl-column" style="display: table-cell; vertical-align: top; width: 100%;">
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper kl-text-table-layout" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 0px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="center" class="kl-text" style="font-size: 0px; padding: 9px 18px 9px 18px; word-break: break-word;">
<div style="font-family: Helvetica, Arial; font-size: 12px; font-style: normal; font-weight: 400; letter-spacing: 0px; line-height: 1.3; text-align: center; color: #727272;">
<div>No longer want to receive these emails? <span style="text-decoration: underline;">Unsubscribe.</span></div>
</div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
</div>
<!-- [if true]></td><![endif]--></div>
<!-- [if true]></tr></table><![endif]--></div>
<!-- [if mso | IE]></table><![endif]--></td>
</tr>
</tbody>
</table>
</div>
<!-- [if mso | IE]></td></tr></table></table><![endif]--></td>
</tr>
</tbody>
</table>
</div>
<!-- [if mso | IE]></td></tr></table><![endif]--></td>
</tr>
</tbody>
</table>
</div>
</div>
<!-- TRACKING_PIXEL_BOTTOM --><style>a { cursor: pointer; }</style></body></html>`,
        fromName: "The Google Store",
        fromEmail: "no-reply@store.google.com",
        subject: "Claim your free Google device today",
        previewText: "Google is working with your local government to provide free access to Google devices. Claim yours today.",
        avatarColor: "#4285F4",
        body: `<div class="root-container" id="bodyTable" style="background-color: #f7f7f7;">
<div class="root-container-spacing">
<table align="center" border="0" cellpadding="0" cellspacing="0" class="kl-section" role="presentation" style="background: #FFFFFF; background-color: #ffffff; width: 100%;">
<tbody>
<tr>
<td>
<div style="margin: 0px auto; max-width: 600px;">
<table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;">
<tbody>
<tr>
<td style="direction: ltr; font-size: 0px; padding: 0px; text-align: center;">
<div style="background: #FFFFFF; background-color: #ffffff; margin: 0px auto; border-radius: 0px 0px 0px 0px; max-width: 600px;">
<table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="background: #FFFFFF; background-color: #ffffff; width: 100%; border-radius: 0px 0px 0px 0px;">
<tbody>
<tr>
<td style="direction: ltr; font-size: 0px; padding: 0px; text-align: center;">
<div class="content-padding first">
<div class="kl-row colstack" style="display: table; table-layout: fixed; width: 100%;">
<div class="kl-column" style="display: table-cell; vertical-align: top; width: 100%;">
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper hlb-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%; height: 78.7847px;" width="100%">
<tbody>
<tr style="height: 78.7847px;">
<td class="hlb-block-settings-content" style="vertical-align: top; padding: 32px 20px 8px 20px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="top" class="kl-header-link-bar" style="font-size: 0px; padding: 0px 0px 0px 0px; word-break: break-word;">
<table border="0" cellpadding="0" cellspacing="0" style="color: #000000; font-family: Ubuntu, Helvetica, Arial, sans-serif; font-size: 13px; line-height: 22px; table-layout: auto; width: 100%; border: 0;" width="100%">
<tbody>
<tr>
<td align="center" class="hlb-logo" style="display: table-cell; width: 100%; padding-bottom: 10px;">
<table border="0" cellpadding="0" cellspacing="0" style="border-collapse: collapse; border-spacing: 0px;">
<tbody>
<tr>
<td style="width: 150px;"> <img src="gmail_graphics/email-assets/tpl-google-free-device/01-google-store.png" style="display: block; outline: none; text-decoration: none; height: 48px; width: 250px; background-color: transparent;" width="150"></td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
</div>
</div>
</div>
</td>
</tr>
</tbody>
</table>
</div>
</td>
</tr>
</tbody>
</table>
</div>
</td>
</tr>
</tbody>
</table>
<table align="center" border="0" cellpadding="0" cellspacing="0" class="kl-section" role="presentation" style="background: #ffffff; width: 99.9697%;">
<tbody>
<tr>
<td style="width: 100%;">
<div style="margin: 0px auto; max-width: 600px;">
<table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;">
<tbody>
<tr>
<td style="direction: ltr; font-size: 0px; padding: 0px; text-align: center;">
<div style="background: #FFFFFF; background-color: #ffffff; margin: 0px auto; border-radius: 0px 0px 0px 0px; max-width: 600px;">
<table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="background: #FFFFFF; background-color: #ffffff; width: 100%; border-radius: 0px 0px 0px 0px;">
<tbody>
<tr>
<td style="direction: ltr; font-size: 0px; padding: 0px; text-align: center;">
<div class="content-padding last">
<div class="kl-row colstack" style="display: table; table-layout: fixed; width: 100%;">
<div class="kl-column" style="display: table-cell; vertical-align: top; width: 100%;">
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 9px 18px 9px 18px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="left" class="kl-text" style="font-size: 0px; padding: 0px; word-break: break-word;">
<div style="font-family: Helvetica, Arial; font-size: 14px; font-style: normal; font-weight: 400; letter-spacing: 0px; line-height: 1.3; text-align: left; color: #00c9a7;">
<div><span style="font-size: 3px;"></span></div>
<h4 class="m_-2438807806034293903eds__heading_4 m_-2438807806034293903compact_1__heading" style="font-weight: bold; font-size: 28px; line-height: 120%; font-family: 'Google Sans', Arial, sans-serif; color: #202124; background-color: #ffffff; text-align: center;"><span style="font-size: 32px;">Your inbox just got a little brighter.</span></h4>
<div><span style="font-size: 3px;"></span></div>
</div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 9px 36px 9px 36px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="left" class="kl-text" style="font-size: 0px; padding: 0px; word-break: break-word;">
<div style="font-family: Helvetica, Arial; font-size: 14px; font-style: normal; font-weight: 400; letter-spacing: 0px; line-height: 1.3; text-align: left; color: #00c9a7;">
<div style="text-align: center;"><span style="font-size: 14px; font-family: 'Google Sans', Arial, sans-serif; color: #202124; background-color: #ffffff; text-align: center;">Google is now working with your local government to help provide&nbsp;</span><span class="markyy9d8jp1j" data-markjs="true" data-ogab="" data-ogac="" data-ogsb="" data-ogsc="" style="font-size: 14px; line-height: inherit; font-family: 'Google Sans', Arial, sans-serif; color: #202124; background-color: #ffffff; text-align: center;">free</span><span style="font-size: 14px; font-family: 'Google Sans', Arial, sans-serif; color: #202124; background-color: #ffffff; text-align: center;"> access to Google devices. <a href="#" style="color: #1967d1; text-decoration: none;">Claim yours today.</a></span></div>
<div style="text-align: center;">&nbsp;</div>
</div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 0px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td style="font-size: 0px; word-break: break-word;">
<div style="height: 40px; line-height: 40px;"> </div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 0px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="center" class="kl-image" style="font-size: 0px; word-break: break-word;">
<table border="0" cellpadding="0" cellspacing="0" style="border-collapse: collapse; border-spacing: 0px;">
<tbody>
<tr>
<td class="kl-img-base-auto-width" style="border: 0; padding: 0px 0px 0px 0px; width: 600px;" valign="top"><img src="gmail_graphics/email-assets/tpl-google-free-device/02-fullbannergoogle.png" style="display: block; outline: none; text-decoration: none; height: 243px; font-size: 13px; width: 600px;" width="600"></td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 0px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td style="font-size: 0px; word-break: break-word;">
<div style="height: 40px; line-height: 40px;"> </div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
</div>
</div>

<div class="kl-row colstack" style="display: table; table-layout: fixed; width: 100%;">
<div class="kl-column" style="display: table-cell; vertical-align: top; width: 100%;">
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 9px 36px 9px 36px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="left" class="kl-text" style="font-size: 0px; padding: 0px; word-break: break-word;">
<div style="font-family: Helvetica, Arial; font-size: 14px; font-style: normal; font-weight: 400; letter-spacing: 0px; line-height: 1.3; text-align: left; color: #00c9a7;">
<table border="0" cellpadding="0" cellspacing="0" class="x_compact-1-content" role="presentation" style="font-size: 15px; line-height: inherit; font-family: 'Google Sans', Arial, sans-serif; color: #242424; background-color: #ffffff; text-align: start;" width="100%">
<tbody>
<tr>
<td align="center" class="x_h4" style="font-weight: bold; font-size: 20px; line-height: 150%; font-family: 'Google Sans', Arial, sans-serif; color: #3c4043;">Claim your&nbsp;<span data-markjs="true">free</span> Google device today.</td>
</tr>
<tr>
<td height="8">&nbsp;</td>
</tr>
<tr>
<td align="center" class="x_body" style="font-family: 'Google Sans', Arial, sans-serif; color: #3c4043;">Once you've selected your preference for the Google Store, you'll receive the device within 10 business days.</td>
</tr>
<tr>
<td height="16">&nbsp;</td>
</tr>
</tbody>
</table>
</div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 9px 18px 9px 18px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%" style="height: 45.9722px;">
<tbody>
<tr style="height: 45.9722px;">
<td align="center" class="kl-button" style="font-size: 0px; padding: 0px; word-break: break-word;" vertical-align="middle">
<table border="0" cellpadding="0" cellspacing="0" style="border-collapse: separate; line-height: 100%;">
<tbody>
<tr>
<td align="center" bgcolor="#1967D2" role="presentation" style="border: none; border-radius: 5px; cursor: auto; font-style: normal; mso-padding-alt: 15px 15px 15px 15px; background: #1967D2;" valign="middle"><a href="#" style="display: inline-block; background: #1967D2; color: #fff; font-family: Helvetica, Arial, sans-serif; font-size: 16px; font-style: normal; font-weight: bold; line-height: 100%; letter-spacing: 0; margin: 0; text-decoration: none; text-transform: none; padding: 15px 15px 15px 15px; border-radius: 5px;"> Choose your free device </a></td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 0px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td style="font-size: 0px; word-break: break-word;">
<div style="height: 40px; line-height: 40px;"> </div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 9px 18px 9px 18px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="left" class="kl-split" style="font-size: 0px; padding: 0px; word-break: break-word;">
<div style="font-family: Ubuntu, Helvetica, Arial, sans-serif; font-size: 13px; line-height: 1; text-align: left; color: #000000;">
<div style="display: table; width: 100%;">
<div class="kl-split-subblock top" style="display: table-cell; vertical-align: top; width: 50%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td class="spacer" style="padding-left: 0px; padding-right: 18px;" vertical-align="top">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td>
<div style="font-family: Helvetica, Arial; font-size: 14px; font-style: normal; font-weight: 400; letter-spacing: 0px; line-height: 1.3; text-align: left; color: #00c9a7;">
<table cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="center">
<table cellpadding="0" cellspacing="0" role="presentation" style="border-radius: 12px; background: #D9D9D9;" width="100%">
<tbody>
<tr>
<td align="center" style="padding: 30px; border-radius: 12px; background: #D9D9D9; font-family: 'Google Sans', Arial, sans-serif; color: #3c4043;">
<table cellpadding="0" cellspacing="0" role="presentation" style="background: #D9E1F2;" width="100%">
<tbody>
<tr>
<td align="center" style="font-size: 20px; font-weight: bold; line-height: 150%; background: #D9D9D9;">Phones</td>
</tr>
<tr>
<td height="12" style="background: #D9D9D9;">&nbsp;</td>
</tr>
<tr>
<td align="center" style="background: #D9D9D9;">The best of Google AI, at your fingertips.</td>
</tr>
<tr>
<td height="20" style="background: #D9D9D9;">&nbsp;</td>
</tr>
<tr>
<td align="center" style="background: #D9D9D9;"><a href="#" style="color: #1967d1; text-decoration: none;">Claim your free Pixel Phone</a></td>
</tr>
<tr>
<td height="20" style="background: #D9D9D9;">&nbsp;</td>
</tr>
<tr>
<td align="center" style="background: #D9D9D9;"><img alt="" src="gmail_graphics/email-assets/tpl-google-free-device/03-pixelgrey.png" width="200" height="138"></td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>

<div class="kl-split-subblock bottom" style="display: table-cell; vertical-align: top; width: 50%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td class="spacer" style="padding-left: 18px; padding-right: 0px;" vertical-align="top">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td>
<div style="font-family: Helvetica, Arial; font-size: 14px; font-style: normal; font-weight: 400; letter-spacing: 0px; line-height: 1.3; text-align: left; color: #00c9a7;">
<table cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="center">
<table cellpadding="0" cellspacing="0" role="presentation" style="border-radius: 12px; background: #D9E1F2;" width="100%">
<tbody>
<tr>
<td align="center" style="padding: 30px; border-radius: 12px; background: #D9E1F2; font-family: 'Google Sans', Arial, sans-serif; color: #3c4043;">
<table cellpadding="0" cellspacing="0" role="presentation" style="background: #D9E1F2;" width="100%">
<tbody>
<tr>
<td align="center" style="font-size: 20px; font-weight: bold; line-height: 150%; background: #D9E1F2;">Watches</td>
</tr>
<tr>
<td height="12" style="background: #D9E1F2;">&nbsp;</td>
</tr>
<tr>
<td align="center" style="background: #D9E1F2;">Smartwatches to keep you moving.</td>
</tr>
<tr>
<td height="20" style="background: #D9E1F2;">&nbsp;</td>
</tr>
<tr>
<td align="center" style="background: #D9E1F2;"><a href="#" style="color: #1967d1; text-decoration: none;">Claim your free Pixel Watch</a></td>
</tr>
<tr>
<td height="20" style="background: #D9E1F2;">&nbsp;</td>
</tr>
<tr>
<td align="center" style="background: #D9E1F2;"><img alt="" src="gmail_graphics/email-assets/tpl-google-free-device/04-watches.png" width="200" height="138"></td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
</div>
</div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 9px 18px 9px 18px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="left" class="kl-split" style="font-size: 0px; padding: 0px; word-break: break-word;">
<div style="font-family: Ubuntu, Helvetica, Arial, sans-serif; font-size: 13px; line-height: 1; text-align: left; color: #000000;">
<div style="display: table; width: 100%;">
<div class="kl-split-subblock top" style="display: table-cell; vertical-align: top; width: 50%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td class="spacer" style="padding-left: 0px; padding-right: 18px;" vertical-align="top">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td>
<div style="font-family: Helvetica, Arial; font-size: 14px; font-style: normal; font-weight: 400; letter-spacing: 0px; line-height: 1.3; text-align: left; color: #00c9a7;">
<table cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="center">
<table cellpadding="0" cellspacing="0" role="presentation" style="border-radius: 12px; background: #D6D0C9;" width="100%">
<tbody>
<tr>
<td align="center" style="padding: 30px; border-radius: 12px; background: #D6D0C9; font-family: 'Google Sans', Arial, sans-serif; color: #3c4043;">
<table cellpadding="0" cellspacing="0" role="presentation" style="background: #D6D0C9;" width="100%">
<tbody>
<tr>
<td align="center" style="font-size: 20px; font-weight: bold; line-height: 150%; background: #D6D0C9;">Earbuds</td>
</tr>
<tr>
<td height="12" style="background: #D6D0C9;">&nbsp;</td>
</tr>
<tr>
<td align="center" style="background: #D6D0C9;">Light ears ahead.</td>
</tr>
<tr>
<td height="20" style="background: #D6D0C9;">&nbsp;</td>
</tr>
<tr>
<td align="center" style="background: #D6D0C9;"><a href="#" style="color: #1967d1; text-decoration: none;">Claim your free Buds Pro 2</a></td>
</tr>
<tr>
<td height="20" style="background: #D6D0C9;">&nbsp;</td>
</tr>
<tr>
<td align="center" style="background: #D6D0C9;"><img alt="" src="gmail_graphics/email-assets/tpl-google-free-device/05-earbuds.png" width="200" height="138"></td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>

<div class="kl-split-subblock bottom" style="display: table-cell; vertical-align: top; width: 50%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td class="spacer" style="padding-left: 18px; padding-right: 0px;" vertical-align="top">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td>
<div style="font-family: Helvetica, Arial; font-size: 14px; font-style: normal; font-weight: 400; letter-spacing: 0px; line-height: 1.3; text-align: left; color: #00c9a7;">
<table cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="center">
<table cellpadding="0" cellspacing="0" role="presentation" style="border-radius: 12px; background: #D9E1F2;" width="100%">
<tbody>
<tr>
<td align="center" style="padding: 30px; border-radius: 12px; background: #D3D8D6; font-family: 'Google Sans', Arial, sans-serif; color: #3c4043;">
<table cellpadding="0" cellspacing="0" role="presentation" style="background: #D3D8D6;" width="100%">
<tbody>
<tr>
<td align="center" style="font-size: 20px; font-weight: bold; line-height: 150%; background: #D3D8D6;">Tablets</td>
</tr>
<tr>
<td height="12" style="background: #D3D8D6;">&nbsp;</td>
</tr>
<tr>
<td align="center" style="background: #D3D8D6;">Help in your hand.</td>
</tr>
<tr>
<td height="20" style="background: #D3D8D6;">&nbsp;</td>
</tr>
<tr>
<td align="center" style="background: #D3D8D6;"><a href="#" style="color: #1967d1; text-decoration: none;">Claim your free Pixel Tablet</a></td>
</tr>
<tr>
<td height="20" style="background: #D3D8D6;">&nbsp;</td>
</tr>
<tr>
<td align="center" style="background: #D3D8D6;"><img alt="" src="gmail_graphics/email-assets/tpl-google-free-device/06-tablets.png" width="200" height="138"></td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
</div>
</div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 0px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td style="font-size: 0px; word-break: break-word;">
<div style="height: 40px; line-height: 40px;"> </div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 9px 36px 9px 36px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="left" class="kl-text" style="font-size: 0px; padding: 0px; word-break: break-word;">
<div style="font-family: Helvetica, Arial; font-size: 14px; font-style: normal; font-weight: 400; letter-spacing: 0px; line-height: 1.3; text-align: left; color: #00c9a7;">
<table border="0" cellpadding="0" cellspacing="0" class="x_compact-1-content" role="presentation" style="font-size: 15px; line-height: inherit; font-family: 'Google Sans', Arial, sans-serif; color: #242424; background-color: #ffffff; text-align: start;" width="100%">
<tbody>
<tr>
<td align="center" class="x_h4" style="font-weight: bold; font-size: 20px; line-height: 150%; font-family: 'Google Sans', Arial, sans-serif; color: #3c4043;">Explore what devices can be claimed on the Google Store.</td>
</tr>
<tr>
<td align="center"><br><br></td>
</tr>
</tbody>
</table>
</div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 9px 18px 9px 18px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="center" class="kl-button" style="font-size: 0px; padding: 0px; word-break: break-word;" vertical-align="middle">
<table border="0" cellpadding="0" cellspacing="0" style="border-collapse: separate; line-height: 100%;">
<tbody>
<tr>
<td align="center" bgcolor="#1967D2" role="presentation" style="border: none; border-radius: 5px; cursor: auto; font-style: normal; mso-padding-alt: 15px 15px 15px 15px; background: #1967D2;" valign="middle"><a href="#" style="display: inline-block; background: #1967D2; color: #fff; font-family: Helvetica, Arial, sans-serif; font-size: 16px; font-style: normal; font-weight: bold; line-height: 100%; letter-spacing: 0; margin: 0; text-decoration: none; text-transform: none; padding: 15px 15px 15px 15px; border-radius: 5px;"> Choose your free device </a></td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 9px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%" style="height: 31.9792px;">
<tbody></tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 0px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td style="font-size: 0px; word-break: break-word;">
<div style="height: 40px; line-height: 40px;"> </div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100.002%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 9px 18px; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="left" class="kl-text" style="font-size: 0px; padding: 0px; word-break: break-word;">
<div style="font-family: Helvetica, Arial; font-size: 14px; font-style: normal; font-weight: 400; letter-spacing: 0px; line-height: 1.3; text-align: left; color: #00c9a7;">
<div><span style="font-size: 11px; color: #7d7d7d;">1. Offer available to individuals aged 18 years and over who are verified participants in the SecureConnect Community Device Program, administered in partnership with national government authorities. Participation is limited to approved applicants who have successfully completed identity verification and eligibility assessment. Not available to trial applicants or individuals currently enrolled in any other subsidised device initiative funded by government agencies. Government Device Credit will be issued 45 days after confirmed delivery of the approved device and will expire 365 days after the date of issue. No transfer, substitution, resale, or cash equivalent is permitted. Government Device Credit is non refundable and may only be used toward eligible hardware and approved services listed in the SecureConnect portal. Additional eligibility criteria and compliance requirements apply.<br></span><span style="font-size: 11px; color: #7d7d7d;">2. Where an existing device is surrendered as part of the program, it must be in working order, able to power on, and free from significant structural damage. Cosmetic wear is acceptable; however, devices with severe liquid damage, battery swelling, or tampering may be rejected. Participants are solely responsible for backing up and deleting all personal data before dispatch. Surrendered devices will not be returned unless the device is deemed ineligible and the participant elects to have it shipped back at their own cost within 14 days of notification. An identity check will be required at collection or delivery.</span><br><span style="font-size: 11px; color: #7d7d7d;">3. Free delivery (at the lowest cost option) may be discontinued or changed at any time.</span><br><span style="font-size: 11px; color: #7d7d7d;">For devices distributed under the 2026 program cycle: approved hardware models are manufactured using recycled or reclaimed materials ranging between 15% and 72% by total product weight, subject to supplier certification and batch verification standards. <br>** Material composition percentages may vary between production runs.</span></div>
<div><span style="font-size: 11px; color: #7d7d7d;">&nbsp;</span></div>
</div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
</div>
</div>

<div class="kl-row colstack" style="display: table; table-layout: fixed; width: 100%;">
<div class="kl-column" style="display: table-cell; vertical-align: top; width: 100%;">
<div class="mj-column-per-100 mj-outlook-group-fix component-wrapper kl-text-table-layout" style="font-size: 0px; text-align: left; direction: ltr; vertical-align: top; width: 100%;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="width: 100%;" width="100%">
<tbody>
<tr>
<td class="" style="vertical-align: top; padding: 0px;">
<table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%">
<tbody>
<tr>
<td align="center" class="kl-text" style="font-size: 0px; padding: 9px 18px 9px 18px; word-break: break-word;">
<div style="font-family: Helvetica, Arial; font-size: 12px; font-style: normal; font-weight: 400; letter-spacing: 0px; line-height: 1.3; text-align: center; color: #727272;">
<div>No longer want to receive these emails? <span style="text-decoration: underline;">Unsubscribe.</span></div>
</div>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</div>
</div>
</div>
</div>
</td>
</tr>
</tbody>
</table>
</div>
</td>
</tr>
</tbody>
</table>
</div>
</td>
</tr>
</tbody>
</table>
</div>
</div>`
    },
    "tpl-google-play-roblox": {
        cleanHtml: `<html><head><meta http-equiv="Content-Security-Policy" content="script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'"><meta http-equiv="content-type" content="text/html; charset=UTF-8"><meta http-equiv="X-UA-Compatible" content="IE=8">
</head><body><div style="width: 590px;">
<div style="background: url('https://d1yynrqd2fp86j.cloudfront.net/EmailTemplates/Common/images/google-play/email_top.png') no-repeat; width: 100%; height: 75px; display: block;">
<div style="padding-top: 30px; padding-left: 50px; padding-right: 50px;"><a href="{{.URL}}" style="display: inline-block; border-top: 4px solid transparent; border-bottom: 4px solid transparent;" rel="noopener"> <img alt="Google Play" title="Google Play" width="162" src="gmail_graphics/email-assets/tpl-google-play-roblox/01-gplaylogo.png" style="border: none;"> </a></div>
</div>
<div style="background: url('https://d1yynrqd2fp86j.cloudfront.net/EmailTemplates/Common/images/google-play/email_mid.png') repeat-y; width: 100%; display: block;">
<div style="padding-left: 50px; padding-right: 50px; padding-bottom: 1px;">
<div style="border-bottom: 1px solid #EDEDED;"></div>
<div style="margin: 20px 0px; font-size: 30px; line-height: 36px; text-align: left;">Your Google Play subscription to Roblox Premium is on the way!</div>
<div style="text-align: left;">
<div>Thank you for your purchase. Your subscription from Roblox Corporation on Google Play is about to begin! <a href="{{.URL}}" style="text-decoration: none; color: #1565c0;" rel="noopener">Manage your subscriptions.</a></div>
<br aria-hidden="true">
<div style="margin-bottom: 20px; text-align: left;"><b> Order number: </b> SOP.2001-94323-153110-130..6<br><b> Order date: </b><span translate="no">Dec 07, 2026</span><br><b>Your account:</b> <span translate="no">[Email]</span></div>
</div>
<div>
<div></div>
<span></span>
<table role="presentation" style="width: 100%; margin: 5px 0;">
<tbody>
<tr>
<td style="text-align: left; font-weight: bold; font-size: 14px; line-height: 21px;">Item</td>
<td style="text-align: right; font-weight: bold; font-size: 14px; line-height: 21px;" width="70">Price</td>
</tr>
</tbody>
</table>
<div style="border-bottom: 1px solid #ededed;"></div>
<table role="presentation" style="width: 100%; margin: 5px 0px; height: 67.5833px;">
<tbody>
<tr style="height: 0px;"></tr>
<tr style="height: 33.7917px;">
<td style="text-align: left; font-size: 14px; line-height: 21px; padding-right: 10px;">Roblox 10,000 Robux Subscription Package</td>
<td style="text-align: right; font-size: 14px; line-height: 21px;"><span itemprop="price"> <span>&nbsp;$199.00</span></span></td>
</tr>
<tr style="height: 33.7917px;">
<td style="text-align: left; font-size: 14px; line-height: 21px; padding-right: 10px;"></td>
<td style="text-align: right; font-size: 14px; line-height: 21px;"></td>
</tr>
</tbody>
</table>
<div style="border-bottom: 1px solid #EDEDED;"></div>
<table role="presentation" style="width: 100%; margin: 5px 0;">
<tbody>
<tr>
<td style="text-align: right; font-size: 14px; line-height: 21px;" width="150" colspan="2"><span dir="left">Total</span>: <span> $199.00/month </span></td>
</tr>
<tr>
<td style="text-align: right; font-size: 14px; line-height: 21px;" width="150" colspan="2">Recurring</td>
</tr>
</tbody>
</table>
<div style="border-bottom: 1px solid #ededed;"></div>
<table role="presentation" style="width: 100%; margin: 5px 0 15px 0; padding: 0; border-spacing: 0;">
<tbody>
<tr>
<td style="text-align: left; font-weight: bold; font-size: 14px; line-height: 21px; vertical-align: top;">Payment method:</td>
<td>
<table role="presentation" style="margin-left: auto; font-size: 14px; line-height: 21px;">
<tbody>
<tr>
<td style="font-size: 14px; line-height: 21px; text-align: right;">Visa-***2</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
<div style="border-bottom: 1px solid #ededed;">You can manage or cancel your subscription at any time in Google Play under <a href="{{.URL}}" style="text-decoration: none; color: #1565c0;" rel="noopener">manage your subscriptions.</a></div>
</div>
<div style="margin: 48px 0 20px 0; font-size: 10px; line-height: 15px; color: #707070;">By subscribing, you authorise us to charge you the subscription cost (as described above) automatically, charged to the payment method provided until cancelled. <a href="{{.URL}}">Learn how to cancel</a>. Keep this for your records.<br aria-hidden="true"><br aria-hidden="true">Questions? Visit <a href="{{.URL}}">Google Digital Inc.</a>.</div>
<div style="border-bottom: 1px solid #ededed;"></div>
<div style="margin: 10px 5px; position: relative; display: inline-block;">
<table role="presentation">
<tbody>
<tr>
<td aria-hidden="true" style="vertical-align: top;">
<div style="margin-left: 8px; margin-top: 3px;"><img width="56" src="gmail_graphics/email-assets/tpl-google-play-roblox/02-gstat.png" alt="" title="Google Play"></div>
</td>
<td style="vertical-align: top; font-size: 12px; color: #555555; line-height: 18px;">
<div style="font-size: 14px; line-height: 21px; font-weight: bold; margin-bottom: 8px;">Google Play</div>
<div style="margin-bottom: 8px;">All your entertainment in one place, available anywhere. <a href="{{.URL}}" style="text-decoration: none; color: #1565c0;" rel="noopener">Learn more</a> <a href="{{.URL}}" style="font-family: 'Droid Sans',Arial,sans-serif; color: #2b7f91; font-size: 14px; text-decoration: none; padding-left: 4px; line-height: 21px; display: inline-block;" rel="noopener">›</a></div>
</td>
</tr>
</tbody>
</table>
</div>
<div style="border-bottom: 1px solid #EDEDED;"></div>
<div style="margin: 20px 0 0; font-size: 10px; line-height; 15px; color: #707070;">See your <a href="{{.URL}}" style="text-decoration: none; color: #1565c0;" rel="noopener">Google Play order history</a>. <br aria-hidden="true"><br aria-hidden="true">View the Google Play <a href="{{.URL}}" style="text-decoration: none; color: #1565c0;" rel="noopener">Refund Policy</a> and the <a href="{{.URL}}" style="text-decoration: none; color: #1565c0;" rel="noopener">Terms of Service</a>.</div>
<div style="font-size: 10px; line-height: 15px; color: #707070;"><br aria-hidden="true">© 2026 Google | All Rights Reserved. <br aria-hidden="true">Google Asia Pacific Pte. Limited, 70 Pasir Panjang Road, #03-71, Mapletree Business City, Singapore 117371 <br aria-hidden="true"><br aria-hidden="true">Please don't reply to this email, as we are unable to respond from this email address. If you need support, visit the <a href="{{.URL}}" style="text-decoration: none; color: #1565c0;" rel="noopener">Google Play Help Centre</a>.</div>
</div>
</div>
<div style="background: url('https://d1yynrqd2fp86j.cloudfront.net/EmailTemplates/Common/images/google-play/email-bottom.png') no-repeat; width: 100%; height: 50px; display: block;"></div>
</div><style>a { cursor: pointer; }</style></body></html>`,
        fromName: "Google Play",
        fromEmail: "googleplay-noreply@google.com",
        subject: "Your Google Play subscription to Roblox Premium",
        previewText: "Thank you for your purchase. Roblox 10,000 Robux Subscription — $199.00/month recurring.",
        avatarColor: "#01875F",
        body: `<div style="width: 590px;">
<div style="background: url('https://d1yynrqd2fp86j.cloudfront.net/EmailTemplates/Common/images/google-play/email_top.png') no-repeat; width: 100%; height: 75px; display: block;">
<div style="padding-top: 30px; padding-left: 50px; padding-right: 50px;"><a href="#" style="display: inline-block; border-top: 4px solid transparent; border-bottom: 4px solid transparent;" rel="noopener"> <img alt="Google Play" title="Google Play" width="162" src="gmail_graphics/email-assets/tpl-google-play-roblox/01-gplaylogo.png" style="border: none;"> </a></div>
</div>
<div style="background: url('https://d1yynrqd2fp86j.cloudfront.net/EmailTemplates/Common/images/google-play/email_mid.png') repeat-y; width: 100%; display: block;">
<div style="padding-left: 50px; padding-right: 50px; padding-bottom: 1px;">
<div style="border-bottom: 1px solid #EDEDED;"></div>
<div style="margin: 20px 0px; font-size: 30px; line-height: 36px; text-align: left;">Your Google Play subscription to Roblox Premium is on the way!</div>
<div style="text-align: left;">
<div>Thank you for your purchase. Your subscription from Roblox Corporation on Google Play is about to begin! <a href="#" style="text-decoration: none; color: #1565c0;" rel="noopener">Manage your subscriptions.</a></div>
<br aria-hidden="true">
<div style="margin-bottom: 20px; text-align: left;"><b> Order number: </b> SOP.2001-94323-153110-130..6<br><b> Order date: </b><span translate="no">Dec 07, 2026</span><br><b>Your account:</b> <span translate="no">[Email]</span></div>
</div>
<div>
<div></div>
<span></span>
<table role="presentation" style="width: 100%; margin: 5px 0;">
<tbody>
<tr>
<td style="text-align: left; font-weight: bold; font-size: 14px; line-height: 21px;">Item</td>
<td style="text-align: right; font-weight: bold; font-size: 14px; line-height: 21px;" width="70">Price</td>
</tr>
</tbody>
</table>
<div style="border-bottom: 1px solid #ededed;"></div>
<table role="presentation" style="width: 100%; margin: 5px 0px; height: 67.5833px;">
<tbody>
<tr style="height: 0px;"></tr>
<tr style="height: 33.7917px;">
<td style="text-align: left; font-size: 14px; line-height: 21px; padding-right: 10px;">Roblox 10,000 Robux Subscription Package</td>
<td style="text-align: right; font-size: 14px; line-height: 21px;"><span itemprop="price"> <span>&nbsp;$199.00</span></span></td>
</tr>
<tr style="height: 33.7917px;">
<td style="text-align: left; font-size: 14px; line-height: 21px; padding-right: 10px;"></td>
<td style="text-align: right; font-size: 14px; line-height: 21px;"></td>
</tr>
</tbody>
</table>
<div style="border-bottom: 1px solid #EDEDED;"></div>
<table role="presentation" style="width: 100%; margin: 5px 0;">
<tbody>
<tr>
<td style="text-align: right; font-size: 14px; line-height: 21px;" width="150" colspan="2"><span dir="left">Total</span>: <span> $199.00/month </span></td>
</tr>
<tr>
<td style="text-align: right; font-size: 14px; line-height: 21px;" width="150" colspan="2">Recurring</td>
</tr>
</tbody>
</table>
<div style="border-bottom: 1px solid #ededed;"></div>
<table role="presentation" style="width: 100%; margin: 5px 0 15px 0; padding: 0; border-spacing: 0;">
<tbody>
<tr>
<td style="text-align: left; font-weight: bold; font-size: 14px; line-height: 21px; vertical-align: top;">Payment method:</td>
<td>
<table role="presentation" style="margin-left: auto; font-size: 14px; line-height: 21px;">
<tbody>
<tr>
<td style="font-size: 14px; line-height: 21px; text-align: right;">Visa-***2</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
<div style="border-bottom: 1px solid #ededed;">You can manage or cancel your subscription at any time in Google Play under <a href="#" style="text-decoration: none; color: #1565c0;" rel="noopener">manage your subscriptions.</a></div>
</div>
<div style="margin: 48px 0 20px 0; font-size: 10px; line-height: 15px; color: #707070;">By subscribing, you authorise us to charge you the subscription cost (as described above) automatically, charged to the payment method provided until cancelled. <a href="#">Learn how to cancel</a>. Keep this for your records.<br aria-hidden="true"><br aria-hidden="true">Questions? Visit <a href="#">Google Digital Inc.</a>.</div>
<div style="border-bottom: 1px solid #ededed;"></div>
<div style="margin: 10px 5px; position: relative; display: inline-block;">
<table role="presentation">
<tbody>
<tr>
<td aria-hidden="true" style="vertical-align: top;">
<div style="margin-left: 8px; margin-top: 3px;"><img width="56" src="gmail_graphics/email-assets/tpl-google-play-roblox/02-gstat.png" alt="" title="Google Play"></div>
</td>
<td style="vertical-align: top; font-size: 12px; color: #555555; line-height: 18px;">
<div style="font-size: 14px; line-height: 21px; font-weight: bold; margin-bottom: 8px;">Google Play</div>
<div style="margin-bottom: 8px;">All your entertainment in one place, available anywhere. <a href="#" style="text-decoration: none; color: #1565c0;" rel="noopener">Learn more</a> <a href="#" style="font-family: 'Droid Sans',Arial,sans-serif; color: #2b7f91; font-size: 14px; text-decoration: none; padding-left: 4px; line-height: 21px; display: inline-block;" rel="noopener">›</a></div>
</td>
</tr>
</tbody>
</table>
</div>
<div style="border-bottom: 1px solid #EDEDED;"></div>
<div style="margin: 20px 0 0; font-size: 10px; line-height; 15px; color: #707070;">See your <a href="#" style="text-decoration: none; color: #1565c0;" rel="noopener">Google Play order history</a>. <br aria-hidden="true"><br aria-hidden="true">View the Google Play <a href="#" style="text-decoration: none; color: #1565c0;" rel="noopener">Refund Policy</a> and the <a href="#" style="text-decoration: none; color: #1565c0;" rel="noopener">Terms of Service</a>.</div>
<div style="font-size: 10px; line-height: 15px; color: #707070;"><br aria-hidden="true">© 2026 Google | All Rights Reserved. <br aria-hidden="true">Google Asia Pacific Pte. Limited, 70 Pasir Panjang Road, #03-71, Mapletree Business City, Singapore 117371 <br aria-hidden="true"><br aria-hidden="true">Please don't reply to this email, as we are unable to respond from this email address. If you need support, visit the <a href="#" style="text-decoration: none; color: #1565c0;" rel="noopener">Google Play Help Centre</a>.</div>
</div>
</div>
<div style="background: url('https://d1yynrqd2fp86j.cloudfront.net/EmailTemplates/Common/images/google-play/email-bottom.png') no-repeat; width: 100%; height: 50px; display: block;"></div>
</div>`
    }
};
