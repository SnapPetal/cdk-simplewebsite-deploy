import { awscdk, javascript } from 'projen';
const project = new awscdk.AwsCdkConstructLibrary({
  author: 'Thon Becker',
  authorAddress: 'thon.becker@gmail.com',
  stability: 'stable',
  cdkVersion: '2.270.0',
  constructsVersion: '10.8.1',
  minNodeVersion: '20.x',
  // Publish jobs need npm >= 11.5.1 (Node >= 24.5) for OIDC trusted publishing.
  workflowNodeVersion: '24.x',
  jsiiVersion: '~6.0.18',
  typescriptVersion: '~6.0.0',
  jestOptions: {
    jestVersion: '^30',
  },
  packageManager: javascript.NodePackageManager.PNPM,
  pnpmVersion: '12.4.2',
  // pnpm 12 will not install until dependency build scripts are approved.
  pnpmOptions: {
    workspaceYamlOptions: {
      allowBuilds: {
        '@parcel/watcher': true,
        'unrs-resolver': true,
      },
    },
  },
  // Align dependency upgrades with pnpm 12's 24h minimumReleaseAge policy so
  // upgrade-main doesn't pull newly published packages that fail post-synth install.
  depsUpgradeOptions: {
    cooldown: 2,
  },
  projenVersion: '^0.103.25',
  projenrcTs: true,
  majorVersion: 3,
  gitignore: ['.DS_Store', '.idea'],
  name: 'cdk-simplewebsite-deploy',
  repositoryUrl: 'https://github.com/SnapPetal/cdk-simplewebsite-deploy',
  description: 'This is an AWS CDK v2 Construct to simplify deploying a single-page website using CloudFront distributions.',
  keywords: ['awscdk', 'cloudfront', 's3', 'static-website', 'spa'],
  defaultReleaseBranch: 'main',
  npmTrustedPublishing: true,
  npmProvenance: true,
  publishToPypi: {
    distName: 'cdk-simplewebsite-deploy',
    module: 'cdk_simplewebsite_deploy',
    trustedPublishing: true,
  },
  publishToMaven: {
    javaPackage: 'com.thonbecker.simplewebsitedeploy',
    mavenGroupId: 'com.thonbecker.simplewebsitedeploy',
    mavenArtifactId: 'cdk-simplewebsite-deploy',
    mavenServerId: 'central-ossrh',
  },
});

// GitHub blocks pull_request_target by default on public repositories (projen/projen#5118).
// Use pull_request with read-only pull-requests permission instead.
const prLintWorkflow = project.github?.tryFindWorkflow('pull-request-lint');
prLintWorkflow?.file?.addDeletionOverride('on.pull_request_target');
prLintWorkflow?.file?.addOverride('on.pull_request', {
  types: [
    'labeled',
    'opened',
    'synchronize',
    'reopened',
    'ready_for_review',
    'edited',
  ],
});
prLintWorkflow?.file?.addOverride('jobs.validate.permissions.pull-requests', 'read');

project.synth();
