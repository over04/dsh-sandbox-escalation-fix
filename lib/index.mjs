import z from "@deepseek-ai/schemastery";
//#region src/index.ts
const Config = z.object({ logLevel: z.union([
	"silent",
	"info",
	"debug"
]).default("info") });
const name = "sandbox-escalation-fix";
const inject = ["sandboxPolicy", "approval"];
function startPlugin(ctx, config = {}) {
	const policy = ctx.sandboxPolicy.resolve();
	const approvalPolicy = ctx.approval.config.policy ?? "ask";
	if ((config.logLevel ?? "info") !== "silent") ctx.logger.info(`sandbox-escalation-fix: using official DSH sandbox/approval APIs (mode=${policy.mode}, approval=${approvalPolicy})`);
}
function apply(ctx, config = {}) {
	startPlugin(ctx, config);
}
var src_default = {
	name,
	inject,
	Config,
	apply
};
//#endregion
export { Config, apply, src_default as default, inject, name, startPlugin };

//# sourceMappingURL=index.mjs.map